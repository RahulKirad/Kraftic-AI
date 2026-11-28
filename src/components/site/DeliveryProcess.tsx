import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { process } from "@/lib/content";

const chips: readonly (readonly string[])[] = [
  ["Business goals", "Target audience", "Requirements", "Challenges"],
  ["Solution", "Tech stack", "Architecture", "Scope", "Roadmap"],
  ["User journeys", "Wireframes", "Visual design", "Prototypes"],
  ["Frontend", "Backend", "Databases", "Integrations", "AI"],
  ["Functionality", "Responsiveness", "Performance", "Integrations", "User workflows"],
  ["Infrastructure", "Deployment", "Go-live"],
  ["Improvements", "Maintenance", "New features", "Optimisation"],
];

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Interactive 7-step delivery stepper (rail + detail panel + controls). */
export function DeliveryProcess() {
  const [cur, setCur] = useState(0);
  const total = process.length;
  const last = total - 1;
  const go = (i: number) => setCur(Math.max(0, Math.min(last, i)));
  const [title, desc] = process[cur] ?? process[0];
  const stepChips = chips[cur] ?? [];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(cur + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(cur - 1);
    }
  };

  return (
    <div className="dp" onKeyDown={onKeyDown}>
      <nav className="dp-rail" aria-label="Delivery steps" style={{ "--dp-progress": cur / last } as CSSProperties}>
        <div className="dp-rail__fill" aria-hidden="true" />
        {process.map(([step], i) => (
          <button
            key={step}
            type="button"
            className={`dp-node${i === cur ? " is-active" : ""}${i < cur ? " is-done" : ""}`}
            aria-label={`Step ${i + 1}: ${step}`}
            aria-current={i === cur ? "step" : undefined}
            onClick={() => go(i)}
          >
            <span className="dp-node__dot">{pad(i)}</span>
            <span className="dp-node__lbl">{step}</span>
          </button>
        ))}
      </nav>

      <section className="dp-panel" aria-live="polite">
        <div className="dp-panel__num">
          <div className="dp-panel__big">{pad(cur)}</div>
          <p className="dp-panel__of">
            Step {cur + 1} of {total}
          </p>
        </div>
        <div key={cur} className="dp-panel__content">
          <h3>{title}</h3>
          <p>{desc}</p>
          <ul className="dp-chips">
            {stepChips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="dp-controls">
        <button type="button" className="dp-btn" onClick={() => go(cur - 1)} disabled={cur === 0}>
          Back
        </button>
        <div className="dp-bar" aria-hidden="true">
          <i style={{ width: `${((cur + 1) / total) * 100}%` }} />
        </div>
        <button type="button" className="dp-btn dp-btn--primary" onClick={() => setCur(cur === last ? 0 : cur + 1)}>
          {cur === last ? "Start over" : "Next step"}
        </button>
      </div>
      <p className="dp-hint">Use the arrow keys or tap a step to move through the process.</p>
    </div>
  );
}
