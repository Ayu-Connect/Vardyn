"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  budgetOptions,
  emptyLead,
  industryOptions,
  leadSchema,
  needOptions,
  normalizeNeedId,
  recommendedCapabilities,
  restoreDraft,
  safeDraft,
  sizeOptions,
  stageOptions,
  stepErrors,
  timelineOptions,
  type LeadDraft,
} from "@/lib/leads/schema";
import "./discovery-form.css";

const storageKey = "vardyn-discovery-selections-v1";
const steps = [
  "Your needs",
  "Your business",
  "Current systems",
  "Project stage",
  "Scope & timing",
  "Contact details",
  "Review & send",
];
const stepTitles = [
  "What would you like to change?",
  "A little context goes a long way.",
  "Where are the points of friction?",
  "Where are you in the process?",
  "Let’s define the starting point.",
  "Who should we speak with?",
  "Your next chapter starts here.",
];

export function DiscoveryForm() {
  const [draft, setDraft] = useState<LeadDraft>({ ...emptyLead });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{
    message: string;
    demo: boolean;
    reference?: string;
  } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const capabilities = recommendedCapabilities(draft.needs);

  useEffect(() => {
    started.current = Date.now();
    queueMicrotask(() => {
      try {
        const saved = sessionStorage.getItem(storageKey);
        const restored = saved ? restoreDraft(JSON.parse(saved)) : {};
        const queryNeeds = new URLSearchParams(window.location.search)
          .get("needs")
          ?.split(",")
          .map(normalizeNeedId)
          .filter((id) => needOptions.some((option) => option.id === id));
        setDraft((previous) => ({
          ...previous,
          ...restored,
          ...(queryNeeds?.length
            ? { needs: Array.from(new Set(queryNeeds)) }
            : {}),
        }));
        if (saved)
          setNotice(
            "Your business selections were restored for this tab. Contact details are never stored in this draft.",
          );
      } catch {
        /* Storage may be unavailable. The form works without it. */
      }
    });
    return () => controller.current?.abort();
  }, []);

  function update<K extends keyof LeadDraft>(field: K, value: LeadDraft[K]) {
    setDraft((previous) => {
      const next = { ...previous, [field]: value };
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(safeDraft(next)));
      } catch {
        /* Optional storage. */
      }
      return next;
    });
    setErrors((previous) => {
      const next = { ...previous };
      delete next[field];
      return next;
    });
    setNotice("");
  }

  function move(nextStep: number) {
    setStep(nextStep);
    setErrors({});
    setNotice("");
    requestAnimationFrame(() => heading.current?.focus());
  }

  function continueStep() {
    const found = stepErrors({ ...draft, startedAt: started.current }, step);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() =>
        document
          .querySelector<HTMLElement>(".discovery-form [aria-invalid='true']")
          ?.focus(),
      );
      return;
    }
    move(step + 1);
  }

  function clearDraft() {
    try {
      sessionStorage.removeItem(storageKey);
    } catch {
      /* Optional storage. */
    }
    setDraft({ ...emptyLead });
    started.current = Date.now();
    setResult(null);
    move(0);
    setNotice("Draft cleared from this tab.");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (step < 6) {
      continueStep();
      return;
    }
    const payload = { ...draft, startedAt: started.current };
    const checked = leadSchema.safeParse(payload);
    if (!checked.success) {
      setErrors(
        Object.fromEntries(
          checked.error.issues.map((issue) => [
            String(issue.path[0]),
            issue.message,
          ]),
        ),
      );
      setNotice("Please check your details and consent before sending.");
      return;
    }
    setPending(true);
    setNotice("");
    controller.current = new AbortController();
    const timeout = setTimeout(() => controller.current?.abort(), 15000);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.data),
        signal: controller.current.signal,
      });
      const data = await response.json();
      if (!response.ok) {
        setNotice(
          typeof data.error === "string"
            ? data.error
            : "Your request could not be sent. Please try again.",
        );
        if (data.fields && typeof data.fields === "object")
          setErrors(data.fields);
        return;
      }
      if (data.mode === "demo" && data.persisted === false) {
        setResult({
          demo: true,
          message: "Development demonstration only. Nothing was sent or saved.",
        });
      } else if (
        data.mode === "live" &&
        data.persisted === true &&
        typeof data.reference === "string"
      ) {
        setResult({
          demo: false,
          message: "Your consultation request has been received.",
          reference: data.reference,
        });
        try {
          sessionStorage.removeItem(storageKey);
        } catch {
          /* Optional storage. */
        }
        setDraft({ ...emptyLead });
      } else
        setNotice(
          "An unexpected response was received. Delivery could not be confirmed; please try again later.",
        );
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setNotice(
        "Delivery could not be confirmed. Check your connection and try again. A timed-out request may have reached the server.",
      );
    } finally {
      clearTimeout(timeout);
      setPending(false);
    }
  }

  function error(field: string) {
    return errors[field] ? (
      <span className="discovery-error" id={`error-${field}`}>
        {errors[field]}
      </span>
    ) : null;
  }
  function selectField(
    field: "industry" | "size" | "stage" | "budget" | "timeline",
    label: string,
    options: readonly string[],
  ) {
    return (
      <label className="discovery-field" htmlFor={`discovery-${field}`}>
        <span id={`label-${field}`}>{label}</span>
        <select
          id={`discovery-${field}`}
          aria-labelledby={`label-${field}`}
          value={draft[field]}
          onChange={(event) =>
            update(field, event.target.value as LeadDraft[typeof field])
          }
          aria-invalid={Boolean(errors[field])}
          aria-describedby={errors[field] ? `error-${field}` : undefined}
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {error(field)}
      </label>
    );
  }

  return (
    <section
      className="discovery-form"
      id="business-discovery"
      aria-label="Business discovery consultation"
    >
      <aside className="discovery-sidebar">
        <p className="discovery-eyebrow">BUSINESS DISCOVERY</p>
        <h2>A better system starts with a conversation.</h2>
        <p>
          Tell us what needs to work differently. We’ll use your context to
          shape a useful first discussion.
        </p>
        <ol className="discovery-steps" aria-label="Form progress">
          {steps.map((label, index) => (
            <li
              key={label}
              aria-current={index === step && !result ? "step" : undefined}
            >
              <span aria-hidden="true">
                {index < step ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              {label}
            </li>
          ))}
        </ol>
        <p className="discovery-draft-note">
          Only business option selections are saved in this tab. Your name,
          email, company and written challenges are not saved as a draft.
        </p>
        <button
          type="button"
          className="discovery-clear"
          onClick={clearDraft}
          disabled={pending}
        >
          Clear draft
        </button>
      </aside>
      <div className="discovery-main">
        {result ? (
          <div className="discovery-result" role="status">
            <span className="discovery-eyebrow">
              {result.demo ? "DEVELOPMENT DEMO" : "REQUEST RECEIVED"}
            </span>
            <h3 ref={heading} tabIndex={-1}>
              {result.message}
            </h3>
            {result.demo ? (
              <p>
                This tests the consultation flow without contacting Vardyn Labs
                or storing your details. Configure Supabase to enable real
                delivery.
              </p>
            ) : (
              <>
                <p>
                  Your business context is now available for review by the team.
                  No response time has been promised.
                </p>
                <p className="discovery-reference">
                  Reference: {result.reference}
                </p>
              </>
            )}
            <button
              type="button"
              onClick={clearDraft}
              className="discovery-primary"
            >
              Start a new discovery
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="discovery-progress" aria-hidden="true">
              <span style={{ width: `${((step + 1) / 7) * 100}%` }} />
            </div>
            <p className="discovery-eyebrow">
              STEP {String(step + 1).padStart(2, "0")} / 07
            </p>
            <h3 ref={heading} tabIndex={-1}>
              {stepTitles[step]}
            </h3>
            <p className="discovery-step-help">
              {
                [
                  "Select every challenge that applies. Recommendations use transparent rules, not a live AI model.",
                  "Choose the closest fit. These selections help frame the discussion.",
                  "A few sentences are enough. Do not include passwords, financial records or confidential personal information.",
                  "An early idea is a valid starting point.",
                  "These are planning estimates in USD, not quotes or commitments.",
                  "All three fields are required. We will use these details to discuss your request.",
                  "Check your details. Sending creates a consultation request only; it does not enter you into a service agreement.",
                ][step]
              }
            </p>

            {step === 0 && (
              <fieldset className="discovery-needs">
                <legend className="discovery-sr">Business needs</legend>
                {needOptions.map((option) => (
                  <label
                    key={option.id}
                    className={
                      draft.needs.includes(option.id) ? "is-selected" : ""
                    }
                  >
                    <input
                      type="checkbox"
                      checked={draft.needs.includes(option.id)}
                      onChange={() =>
                        update(
                          "needs",
                          draft.needs.includes(option.id)
                            ? draft.needs.filter((need) => need !== option.id)
                            : [...draft.needs, option.id],
                        )
                      }
                      aria-invalid={Boolean(errors.needs)}
                      aria-describedby={
                        errors.needs ? "error-needs" : undefined
                      }
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
                {error("needs")}
              </fieldset>
            )}
            {step === 1 && (
              <div className="discovery-field-grid">
                {selectField("industry", "Industry", industryOptions)}
                {selectField("size", "Business size", sizeOptions)}
              </div>
            )}
            {step === 2 && (
              <label className="discovery-field" htmlFor="discovery-systems">
                <span id="label-systems">Existing systems and challenges</span>
                <textarea
                  id="discovery-systems"
                  aria-labelledby="label-systems"
                  value={draft.systems}
                  minLength={10}
                  maxLength={3000}
                  rows={7}
                  placeholder="For example: Our sales pipeline lives in spreadsheets, and the team re-enters orders into three tools."
                  onChange={(event) => update("systems", event.target.value)}
                  aria-invalid={Boolean(errors.systems)}
                  aria-describedby={
                    errors.systems
                      ? "systems-help error-systems"
                      : "systems-help"
                  }
                  required
                />
                <small id="systems-help">
                  10–3,000 characters · {draft.systems.length}/3,000
                </small>
                {error("systems")}
              </label>
            )}
            {step === 3 && selectField("stage", "Project stage", stageOptions)}
            {step === 4 && (
              <div className="discovery-field-grid">
                {selectField("budget", "Estimated budget", budgetOptions)}
                {selectField("timeline", "Preferred timeline", timelineOptions)}
              </div>
            )}
            {step === 5 && (
              <div className="discovery-contact-fields">
                {(
                  [
                    {
                      field: "name",
                      label: "Your name",
                      type: "text",
                      complete: "name",
                      max: 100,
                    },
                    {
                      field: "email",
                      label: "Email address",
                      type: "email",
                      complete: "email",
                      max: 254,
                    },
                    {
                      field: "company",
                      label: "Company / organization",
                      type: "text",
                      complete: "organization",
                      max: 160,
                    },
                  ] as const
                ).map(({ field, label, type, complete, max }) => (
                  <label
                    className="discovery-field"
                    key={field}
                    htmlFor={`discovery-${field}`}
                  >
                    <span id={`label-${field}`}>{label}</span>
                    <input
                      id={`discovery-${field}`}
                      aria-labelledby={`label-${field}`}
                      type={type}
                      autoComplete={complete}
                      maxLength={max}
                      value={draft[field]}
                      onChange={(event) => update(field, event.target.value)}
                      aria-invalid={Boolean(errors[field])}
                      aria-describedby={
                        errors[field] ? `error-${field}` : undefined
                      }
                      required
                    />
                    {error(field)}
                  </label>
                ))}
              </div>
            )}
            {step === 6 && (
              <div className="discovery-review">
                <dl>
                  <div>
                    <dt>Business needs</dt>
                    <dd>
                      {needOptions
                        .filter((option) => draft.needs.includes(option.id))
                        .map((option) => option.label)
                        .join(" ")}
                    </dd>
                  </div>
                  <div>
                    <dt>Business</dt>
                    <dd>
                      {draft.company} · {draft.industry} · {draft.size}
                    </dd>
                  </div>
                  <div>
                    <dt>Existing systems</dt>
                    <dd className="discovery-preserve">{draft.systems}</dd>
                  </div>
                  <div>
                    <dt>Planning context</dt>
                    <dd>
                      {draft.stage} · {draft.budget} · {draft.timeline}
                    </dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      {draft.name} · {draft.email}
                    </dd>
                  </div>
                </dl>
                <label className="discovery-consent">
                  <input
                    type="checkbox"
                    checked={draft.consent}
                    onChange={(event) =>
                      update("consent", event.target.checked)
                    }
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={
                      errors.consent ? "error-consent" : undefined
                    }
                  />
                  <span>
                    I agree that Vardyn Labs may process these details to
                    respond to this request, as described in the{" "}
                    <Link href="/privacy">Privacy Policy</Link>.
                  </span>
                </label>
                {error("consent")}
              </div>
            )}
            {capabilities.length > 0 && (step === 0 || step === 6) && (
              <div className="discovery-recommendations">
                <p className="discovery-eyebrow">SUGGESTED CAPABILITIES</p>
                <p>{capabilities.join(" · ")}</p>
                <small>
                  Based on selected needs. Scope and suitability require a
                  conversation.
                </small>
              </div>
            )}
            <div className="discovery-trap" aria-hidden="true">
              <label htmlFor="discovery-website">
                Leave this field empty
                <input
                  id="discovery-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={draft.website}
                  onChange={(event) => update("website", event.target.value)}
                />
              </label>
            </div>
            {notice && (
              <p
                className="discovery-notice"
                role={
                  Object.keys(errors).length || step === 6 ? "alert" : "status"
                }
              >
                {notice}
              </p>
            )}
            <div className="discovery-actions">
              {step > 0 && (
                <button
                  type="button"
                  className="discovery-back"
                  onClick={() => move(step - 1)}
                  disabled={pending}
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                className="discovery-primary"
                disabled={pending}
              >
                {pending
                  ? "Sending request…"
                  : step === 6
                    ? "Send consultation request"
                    : "Continue"}
              </button>
            </div>
            <p className="discovery-privacy-note">
              No marketing subscription.{" "}
              <Link href="/privacy">How your information is handled</Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

export default DiscoveryForm;
