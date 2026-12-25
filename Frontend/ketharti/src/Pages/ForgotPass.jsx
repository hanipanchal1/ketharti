import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiMail,
} from "react-icons/fi";
import Hero3D from "../components/Hero3D.jsx";
import { Brand } from "../components/Mark.jsx";
import { calm, lenis } from "../fx.js";
import "./auth.css";

const ForgotPass = () => {
  const rootRef = useRef(null);
  const progress = useRef(0);
  const hover = useRef(-1);

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  // Lock page to a single viewport with zero scrollbar while on /forgot-password
  useEffect(() => {
    const prevTitle = document.title;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.title = "Forgot Password | Ketharti Venture";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.title = prevTitle;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      lenis?.start();
    };
  }, []);

  // Cursor-tracked radial gold spotlight + staggered GSAP entrance
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let glowRaf = 0;
    let last = null;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      last = { x: e.clientX, y: e.clientY };
      if (glowRaf) return;
      glowRaf = requestAnimationFrame(() => {
        glowRaf = 0;
        if (!last) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${last.x - r.x}px`);
        el.style.setProperty("--gy", `${last.y - r.y}px`);
      });
    };
    el.addEventListener("pointermove", onMove, { passive: true });

    if (calm) {
      return () => {
        if (glowRaf) cancelAnimationFrame(glowRaf);
        el.removeEventListener("pointermove", onMove);
      };
    }

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".kv-auth-bar", { y: -14, opacity: 0, duration: 0.6 })
        .from(
          ".kv-auth-card",
          { y: 24, opacity: 0, scale: 0.985, duration: 0.75 },
          "-=0.35"
        )
        .from(
          ".kv-auth-anim",
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            stagger: 0.055,
            clearProps: "transform,opacity",
          },
          "-=0.4"
        )
        .from(
          ".kv-auth-aside",
          { y: 14, opacity: 0, duration: 0.65 },
          "-=0.35"
        );
    }, el);

    return () => {
      ctx.revert();
      if (glowRaf) cancelAnimationFrame(glowRaf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  const triggerShake = () => {
    setShaking(false);
    requestAnimationFrame(() => setShaking(true));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      triggerShake();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      triggerShake();
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 850);
  };

  return (
    <div ref={rootRef} className="kv-auth">
      <Hero3D progress={progress} hover={hover} />

      <header className="kv-auth-bar">
        <Link to="/" aria-label="Ketharti Venture, home">
          <Brand />
        </Link>
        <Link to="/" className="kv-auth-back" aria-label="Back to home">
          <FiArrowLeft />
          <span>Back to home</span>
        </Link>
      </header>

      <main className="kv-auth-main">
        <section
          className={`kv-auth-card${shaking ? " shake" : ""}`}
          onAnimationEnd={() => setShaking(false)}
          aria-labelledby="forgot-heading"
        >
          <span className="kv-auth-eyebrow kv-auth-anim">Account Recovery</span>

          {sent ? (
            <div className="kv-auth-form">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "48px",
                  height: "48px",
                  borderRadius: "14px",
                  background: "rgba(236, 202, 116, 0.14)",
                  border: "1px solid rgba(236, 202, 116, 0.35)",
                  color: "#ecca74",
                  fontSize: "1.4rem",
                }}
              >
                <FiCheckCircle aria-hidden="true" />
              </div>

              <div>
                <h1 id="forgot-heading" className="kv-auth-title">
                  Check your inbox
                </h1>
                <p className="kv-auth-subtitle" style={{ marginBottom: 0 }}>
                  If an account exists for{" "}
                  <strong style={{ color: "#ecca74", fontWeight: 500 }}>
                    {email.trim()}
                  </strong>
                  , a password reset link will arrive shortly.
                </p>
              </div>

              <div className="kv-auth-notice" role="status">
                UI validated — connect this handler to your password reset API to
                send real emails.
              </div>

              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setEmail("");
                }}
                className="kv-auth-submit"
              >
                <span>Try another email</span>
              </button>
            </div>
          ) : (
            <>
              <h1 id="forgot-heading" className="kv-auth-title kv-auth-anim">
                Forgot password?
              </h1>
              <p className="kv-auth-subtitle kv-auth-anim">
                Enter your registered email and we will send you a link to reset
                your password.
              </p>

              <form onSubmit={handleSubmit} noValidate className="kv-auth-form">
                <div className="kv-auth-field kv-auth-anim">
                  <label htmlFor="forgot-email" className="kv-auth-label">
                    Email address
                  </label>
                  <div className="kv-auth-input-wrap">
                    <FiMail className="kv-auth-icon" aria-hidden="true" />
                    <input
                      id="forgot-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="you@company.com"
                      className={`kv-auth-input${error ? " has-error" : ""}`}
                    />
                  </div>
                  {error && <span className="kv-auth-error">{error}</span>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="kv-auth-submit kv-auth-anim"
                >
                  {loading ? (
                    <>
                      <span className="kv-auth-spinner" aria-hidden="true" />
                      <span>Sending link...</span>
                    </>
                  ) : (
                    <>
                      <span>Send reset link</span>
                      <FiArrowRight aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          <div className="kv-auth-footer kv-auth-anim">
            <p style={{ margin: 0 }}>
              Remember your password?{" "}
              <Link to="/login" className="kv-auth-link">
                Back to sign in
              </Link>
            </p>
            <span className="kv-auth-trust">
              Protected trade portal · Ketharti Ventures Pvt. Ltd.
            </span>
          </div>
        </section>

        <aside className="kv-auth-aside" aria-hidden="true">
          <p>Secure access to your quotations and trade documents.</p>
          <span>India · Global Trade</span>
        </aside>
      </main>
    </div>
  );
};

export default ForgotPass;
