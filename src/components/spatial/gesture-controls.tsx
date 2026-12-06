"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { HandLandmarker } from "@mediapipe/tasks-vision";
import {
  classifyHands,
  createGestureMemory,
  type GestureResult,
} from "@/features/gesture-engine/classifier";

type CameraStatus =
  | "off"
  | "requesting"
  | "loading"
  | "calibrating"
  | "tracking"
  | "lost"
  | "error";
type Props = {
  onGesture: (result: GestureResult) => void;
  onStatus: (status: CameraStatus) => void;
};
const WASM_URL =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm";
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

export function GestureControls({ onGesture, onStatus }: Props) {
  const [status, setStatus] = useState<CameraStatus>("off");
  const [explanation, setExplanation] = useState(false);
  const [error, setError] = useState("");
  const [sensitivity, setSensitivity] = useState(1);
  const [calibration, setCalibration] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const model = useRef<HandLandmarker | null>(null);
  const frame = useRef<number>(0);
  const generation = useRef(0);
  const callbacks = useRef({ onGesture, onStatus });
  const sensitivityRef = useRef(sensitivity);
  useEffect(() => {
    callbacks.current = { onGesture, onStatus };
  }, [onGesture, onStatus]);
  useEffect(() => {
    sensitivityRef.current = sensitivity;
  }, [sensitivity]);
  const updateStatus = useCallback((next: CameraStatus) => {
    setStatus(next);
    callbacks.current.onStatus(next);
  }, []);

  const stop = useCallback(() => {
    generation.current += 1;
    cancelAnimationFrame(frame.current);
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
    model.current?.close();
    model.current = null;
  }, []);
  const turnOff = useCallback(() => {
    stop();
    setCalibration(0);
    updateStatus("off");
  }, [stop, updateStatus]);
  useEffect(() => {
    const hidden = () => {
      if (document.hidden) turnOff();
    };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      document.removeEventListener("visibilitychange", hidden);
      stop();
    };
  }, [stop, turnOff]);

  async function activate() {
    stop();
    const session = generation.current;
    setError("");
    setCalibration(0);
    updateStatus("requesting");
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext)
        throw new Error(
          "Camera access needs a supported browser and HTTPS or localhost. Standard controls remain available.",
        );
      const camera = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
        audio: false,
      });
      if (session !== generation.current) {
        camera.getTracks().forEach((track) => track.stop());
        return;
      }
      stream.current = camera;
      updateStatus("loading");
      const { FilesetResolver, HandLandmarker: Landmarker } = await import(
        "@mediapipe/tasks-vision"
      );
      if (session !== generation.current) return;
      const vision = await FilesetResolver.forVisionTasks(WASM_URL);
      // A user can stop the camera while WASM initializes. Do not start a
      // model download or allocate a tracker for a cancelled activation.
      if (session !== generation.current) return;
      const tracker = await Landmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: MODEL_URL, delegate: "CPU" },
        runningMode: "VIDEO",
        numHands: 2,
        minHandDetectionConfidence: 0.7,
        minHandPresenceConfidence: 0.7,
        minTrackingConfidence: 0.7,
      });
      if (session !== generation.current) {
        tracker.close();
        return;
      }
      model.current = tracker;
      if (!video.current)
        throw new Error(
          "Camera preview could not initialize. Please try again.",
        );
      video.current.srcObject = camera;
      await video.current.play();
      if (session !== generation.current) return;
      updateStatus("calibrating");
      const memory = createGestureMemory();
      let steadyFrames = 0;
      let lastTime = -1;
      let lastInference = 0;
      let lost = false;
      let calibrationPalm: { x: number; y: number } | null = null;
      const tick = (time: number) => {
        if (session !== generation.current) return;
        const element = video.current;
        if (
          element &&
          element.readyState >= 2 &&
          element.currentTime !== lastTime &&
          time - lastInference >= 66
        ) {
          lastInference = time;
          lastTime = element.currentTime;
          try {
            const result = tracker.detectForVideo(element, time);
            const gesture = classifyHands(
              result.landmarks.map((points, index) => ({
                points,
                confidence: result.handedness[index]?.[0]?.score ?? 0,
              })),
              time,
              memory,
              sensitivityRef.current,
            );
            if (steadyFrames < 20) {
              // Calibration requires consecutive confident open-palm frames; no actions fire here.
              const currentPalm = result.landmarks[0]?.[9];
              const steady =
                currentPalm &&
                (!calibrationPalm ||
                  Math.hypot(
                    currentPalm.x - calibrationPalm.x,
                    currentPalm.y - calibrationPalm.y,
                  ) < 0.06);
              steadyFrames =
                gesture.tracking && gesture.open && steady
                  ? steadyFrames + 1
                  : 0;
              calibrationPalm = currentPalm ?? null;
              setCalibration(steadyFrames);
              if (steadyFrames === 20) {
                updateStatus("tracking");
                memory.pinch = false;
                memory.candidateAt = null;
              }
            } else {
              if (!gesture.tracking && !lost) {
                lost = true;
                updateStatus("lost");
              }
              if (gesture.tracking && lost) {
                lost = false;
                updateStatus("tracking");
              }
              callbacks.current.onGesture(gesture);
            }
          } catch {
            stop();
            setError(
              "Hand tracking stopped safely. Turn the camera on again or use the standard controls.",
            );
            updateStatus("error");
            return;
          }
        }
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    } catch (cause) {
      if (session !== generation.current) return;
      stop();
      const message =
        cause instanceof DOMException && cause.name === "NotAllowedError"
          ? "Camera permission was denied. You can explore everything with mouse, keyboard or touch."
          : cause instanceof DOMException && cause.name === "NotFoundError"
            ? "No camera was found. Mouse, keyboard and touch controls remain available."
            : cause instanceof Error
              ? cause.message
              : "Camera tracking is unavailable. Standard controls remain available.";
      setError(message);
      updateStatus("error");
    }
  }

  const active = !["off", "error"].includes(status);
  return (
    <div className="gesture-controls">
      <div className="gesture-control-heading">
        <div>
          <span className="spatial-kicker">OPTIONAL INPUT</span>
          <h3>Explore with your hands.</h3>
        </div>
        {active ? (
          <div className="gesture-camera-bar">
            <p role="status">
              {status === "requesting"
                ? "Camera permission requested"
                : status === "loading"
                  ? "Camera active · Loading hand tracker"
                  : status === "calibrating"
                    ? "Camera active · Calibrating locally"
                    : status === "lost"
                      ? "Camera active · Tracking paused"
                      : "Camera active · Tracking locally"}
            </p>
            <button
              className="spatial-button camera-off"
              type="button"
              onClick={turnOff}
            >
              Turn camera off
            </button>
          </div>
        ) : (
          <button
            className="spatial-button"
            type="button"
            onClick={() => setExplanation((v) => !v)}
            aria-expanded={explanation}
          >
            Gesture controls
          </button>
        )}
      </div>
      {(explanation || active || status === "error") && (
        <div className="gesture-onboarding">
          <p>
            Hand tracking runs locally in your browser. No frames are recorded,
            retained or uploaded. After you enable it, your browser asks for
            camera access. Once granted, it downloads MediaPipe WASM from
            jsDelivr and a hand model from Google.
          </p>
          <ol>
            <li>Hold an open palm in view until calibration completes.</li>
            <li>
              Point your index finger, then hold a pinch briefly to select a
              capability.
            </li>
            <li>
              Move an open palm sideways to navigate. Close your hand and move
              to rotate.
            </li>
            <li>
              Move two hands apart to zoom in. Release to stop manipulating.
            </li>
          </ol>
          <label className="gesture-sensitivity">
            Pinch sensitivity{" "}
            <input
              type="range"
              min=".6"
              max="1.5"
              step=".1"
              value={sensitivity}
              onChange={(event) => setSensitivity(Number(event.target.value))}
            />
            <span>{sensitivity.toFixed(1)}</span>
          </label>
          {!active && (
            <button type="button" className="spatial-button" onClick={activate}>
              Enable camera and calibrate
            </button>
          )}
        </div>
      )}
      <div className="gesture-live" hidden={!active}>
        <video
          ref={video}
          autoPlay
          playsInline
          muted
          aria-label="Local camera preview, not recorded"
        />
        <p>
          {status === "requesting"
            ? "Waiting for your camera permission. You can cancel setup at any time."
            : status === "loading"
              ? "Camera active · Downloading and initializing the local hand tracker…"
            : status === "calibrating"
              ? `Camera active · Hold an open palm steady (${calibration}/20 frames).`
              : status === "lost"
                ? "Camera active · Tracking lost. Actions paused. Improve lighting and show your hand."
                : "Camera active · Tracking locally. Either hand works."}
        </p>
      </div>
      {error && (
        <p role="alert" className="gesture-error">
          {error}
        </p>
      )}
    </div>
  );
}
