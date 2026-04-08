"use client";

import Link from "next/link";

import {
  SignInButton,
  SignedIn,
  SignedOut,
  isClerkEnabled,
} from "@/auth/clerk";

const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6 12L10 8L6 4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function LandingHero() {
  const clerkEnabled = isClerkEnabled();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-label">OpenClaw Mission Control</div>
          <h1>
            Run a <span className="hero-highlight">lean control plane.</span>
            <br />
            Keep autonomy visible.
          </h1>
          <p>
            Track approvals, boards, agents, gateways, and live operational
            signals in one place. Start solo, stay in control, and expand only
            when the operation actually needs it.
          </p>

          <div className="hero-actions">
            <SignedOut>
              {clerkEnabled ? (
                <>
                  <SignInButton
                    mode="modal"
                    forceRedirectUrl="/boards"
                    signUpForceRedirectUrl="/boards"
                  >
                    <button type="button" className="btn-large primary">
                      Open Dashboard <ArrowIcon />
                    </button>
                  </SignInButton>
                  <SignInButton
                    mode="modal"
                    forceRedirectUrl="/boards"
                    signUpForceRedirectUrl="/boards"
                  >
                    <button type="button" className="btn-large secondary">
                      Open Boards
                    </button>
                  </SignInButton>
                </>
              ) : (
                <>
                  <Link href="/dashboard" className="btn-large primary">
                    Open Dashboard <ArrowIcon />
                  </Link>
                  <Link href="/boards" className="btn-large secondary">
                    Open Boards
                  </Link>
                </>
              )}
            </SignedOut>

            <SignedIn>
              <Link href="/dashboard" className="btn-large primary">
                Open Dashboard <ArrowIcon />
              </Link>
              <Link href="/boards" className="btn-large secondary">
                Open Boards
              </Link>
            </SignedIn>
          </div>

          <div className="hero-features">
            {["Solo-First Ops", "Approval Queues", "Live Signals"].map(
              (label) => (
                <div key={label} className="hero-feature">
                  <div className="feature-icon">✓</div>
                  <span>{label}</span>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="command-surface">
          <div className="surface-header">
            <div className="surface-title">Command Surface</div>
            <div className="live-indicator">
              <div className="live-dot" />
              LIVE
            </div>
          </div>
          <div className="surface-subtitle">
            <h3>Run operations without losing the thread.</h3>
            <p>
              Boards, approvals, and agent status stay visible while autonomy stays controlled.
            </p>
          </div>
          <div className="metrics-row">
            {[
              { label: "Boards", value: "12" },
              { label: "Agents", value: "08" },
              { label: "Approvals", value: "06" },
            ].map((item) => (
              <div key={item.label} className="metric">
                <div className="metric-value">{item.value}</div>
                <div className="metric-label">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="surface-content">
            <div className="content-section">
              <h4>Operations — In Progress</h4>
              {[
                "Review pending approvals",
                "Stabilize gateway visibility",
                "Tighten agent handoffs",
              ].map((title) => (
                <div key={title} className="status-item">
                  <div className="status-icon progress">⊙</div>
                  <div className="status-item-content">
                    <div className="status-item-title">{title}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="content-section">
              <h4>Approvals — 3 Pending</h4>
              {[
                { title: "Deploy window confirmed", status: "ready" as const },
                { title: "Copy reviewed", status: "waiting" as const },
                { title: "Security sign-off", status: "waiting" as const },
              ].map((item) => (
                <div key={item.title} className="approval-item">
                  <div className="approval-title">{item.title}</div>
                  <div className={`approval-badge ${item.status}`}>
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: "2rem",
              borderTop: "1px solid var(--neutral-200)",
            }}
          >
            <div className="content-section">
              <h4>Signals — Updated Moments Ago</h4>
              {[
                { text: "Lead agent moved approval to review", time: "Now" },
                { text: "Gateway health changed on active board", time: "5m" },
                { text: "Operations backlog stabilized", time: "12m" },
              ].map((signal) => (
                <div key={signal.text} className="signal-item">
                  <div className="signal-text">{signal.text}</div>
                  <div className="signal-time">{signal.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="capabilities">
        <div className="features-grid">
          {[
            {
              title: "Boards as control surfaces",
              description:
                "Keep priorities, dependencies, and execution state visible at a glance.",
            },
            {
              title: "Approvals with guardrails",
              description:
                "Review sensitive actions without losing context or freezing the operation.",
            },
            {
              title: "Realtime operational signals",
              description:
                "See changes as they happen across approvals, agents, gateways, and boards.",
            },
            {
              title: "Audit trail built in",
              description:
                "Every meaningful action leaves a trail, so autonomy stays explainable and reviewable.",
            },
          ].map((feature, idx) => (
            <div key={feature.title} className="feature-card">
              <div className="feature-number">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Start lean. Expand only when the operation needs it.</h2>
          <p>
            Open the dashboard, inspect boards, and keep approvals and signals visible from day one.
          </p>
          <div className="cta-actions">
            <SignedOut>
              {clerkEnabled ? (
                <>
                  <SignInButton
                    mode="modal"
                    forceRedirectUrl="/boards/new"
                    signUpForceRedirectUrl="/boards/new"
                  >
                    <button type="button" className="btn-large white">
                      Open Dashboard
                    </button>
                  </SignInButton>
                  <SignInButton
                    mode="modal"
                    forceRedirectUrl="/boards"
                    signUpForceRedirectUrl="/boards"
                  >
                    <button type="button" className="btn-large outline">
                      Open Boards
                    </button>
                  </SignInButton>
                </>
              ) : (
                <>
                  <Link href="/dashboard" className="btn-large white">
                    Open Dashboard
                  </Link>
                  <Link href="/boards" className="btn-large outline">
                    Open Boards
                  </Link>
                </>
              )}
            </SignedOut>

            <SignedIn>
              <Link href="/dashboard" className="btn-large white">
                Open Dashboard
              </Link>
              <Link href="/boards" className="btn-large outline">
                Open Boards
              </Link>
            </SignedIn>
          </div>
        </div>
      </section>
    </>
  );
}
