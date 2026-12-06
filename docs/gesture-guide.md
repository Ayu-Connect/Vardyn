# Spatial and gesture guide

Open `/experience`. Mouse: drag to rotate; select nodes or capability buttons. Keyboard: focus the stage, arrows navigate, W/A/S/D rotate, +/− zoom, Enter toggles focus, R resets, Escape releases. Touch: one finger rotates; two fingers change zoom. Conventional buttons remain available independently of WebGL and the camera.

Gesture controls → read the local-processing explanation → Enable camera and calibrate. Requires HTTPS or localhost, a supported browser, a webcam and permission. Hold an open palm steady for 20 consecutive confident frames. Camera active status and a camera-off button remain visible.

- Index fingertip: mirrored spatial pointer.
- Thumb/index pinch: dwell/hysteresis/cooldown selection of the pointed capability.
- Open-palm horizontal motion: left/right capability navigation.
- Closed hand with movement: rotation.
- Two hands moving apart/together: zoom.
- Release: stop manipulation. Tracking loss pauses gesture actions.

Adjust pinch sensitivity to your comfort. Use either hand, improve lighting and keep the hand fully in frame. No essential navigation depends on gesture recognition.

Frames are processed locally, never recorded, retained or uploaded by this application. Tracks stop on camera-off, route unmount or hidden document. Activation downloads pinned `@mediapipe/tasks-vision@1.3.0` WASM from `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm` and Google's hand-landmarker model from `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`. Providers see ordinary download metadata. Inference is CPU-based and throttled to about 15 attempts per second on the main thread; actual speed is device-dependent.

Synthetic gesture tests verify classifier logic; mocked browser tests verify lifecycle behavior. Neither proves physical gesture reliability. Test both hands, varied lighting, tracking loss, denial, repeated activation and camera-off on real hardware before production acceptance.
