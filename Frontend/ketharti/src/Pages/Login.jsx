import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  FiArrowLeft,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
} from "react-icons/fi";
import Hero3D from "../components/Hero3D.jsx";
import { Brand } from "../components/Mark.jsx";
import { calm, lenis } from "../fx.js";
import "./auth.css";

const Login = () => {
  const rootRef = useRef(null);
  const progress = useRef(0);
  const hover = useRef(-1);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  // Lock page to a single viewport with zero scrollbar while on /login
  useEffect(() => {
    const prevTitle = document.title;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.title = "Login | Ketharti Venture";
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
          "-=0.35",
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
          "-=0.4",
        )
        .from(
          ".kv-auth-aside",
          { y: 14, opacity: 0, duration: 0.65 },
          "-=0.35",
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
    setNotice("");
    const next = {};

    if (!email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (!password) {
      next.password = "Please enter your password.";
    } else if (password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      triggerShake();
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setNotice(
        "UI validated — connect this handler to your authentication API to complete sign in.",
      );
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
          aria-labelledby="login-heading"
        >
          <span className="kv-auth-eyebrow kv-auth-anim">
            Export Desk Portal
          </span>
          <h1 id="login-heading" className="kv-auth-title kv-auth-anim">
            Welcome back
          </h1>
          <p className="kv-auth-subtitle kv-auth-anim">
            {/* Sign in to access quotations, sample approvals, and live shipment
            documents. */}
          </p>

          <form onSubmit={handleSubmit} noValidate className="kv-auth-form">
            {notice && (
              <div className="kv-auth-notice" role="status">
                {notice}
              </div>
            )}

            <div className="kv-auth-field kv-auth-anim">
              <label htmlFor="login-email" className="kv-auth-label">
                Email address
              </label>
              <div className="kv-auth-input-wrap">
                <FiMail className="kv-auth-icon" aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email)
                      setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  placeholder="you@company.com"
                  className={`kv-auth-input${errors.email ? " has-error" : ""}`}
                />
              </div>
              {errors.email && (
                <span className="kv-auth-error">{errors.email}</span>
              )}
            </div>

            <div className="kv-auth-field kv-auth-anim">
              <label htmlFor="login-password" className="kv-auth-label">
                Password
              </label>
              <div className="kv-auth-input-wrap">
                <FiLock className="kv-auth-icon" aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((prev) => ({ ...prev, password: "" }));
                  }}
                  placeholder="Enter your password"
                  className={`kv-auth-input${errors.password ? " has-error" : ""}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="kv-auth-eye"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && (
                <span className="kv-auth-error">{errors.password}</span>
              )}
            </div>

            <div className="kv-auth-row kv-auth-anim">
              <label className="kv-auth-check">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password" className="kv-auth-link">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="kv-auth-submit kv-auth-anim"
            >
              {loading ? (
                <>
                  <span className="kv-auth-spinner" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <FiArrowRight aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className="kv-auth-footer kv-auth-anim">
            <p style={{ margin: 0 }}>
              New to Ketharti?{" "}
              <Link to="/register" className="kv-auth-link">
                Create an account
              </Link>
            </p>
            <span className="kv-auth-trust">
              Protected trade portal · Ketharti Ventures Pvt. Ltd.
            </span>
          </div>
        </section>

        <aside className="kv-auth-aside" aria-hidden="true">
          <p>One export desk from sample sign-off to bill of lading.</p>
          <span>India · Global Trade</span>
        </aside>
      </main>
    </div>
  );
};

export default Login;
