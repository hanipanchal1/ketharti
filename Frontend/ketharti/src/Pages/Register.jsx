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
  FiPhoneCall,
  FiUser,
} from "react-icons/fi";
import Hero3D from "../components/Hero3D.jsx";
import { Brand } from "../components/Mark.jsx";
import { calm, lenis } from "../fx.js";
import { useSeo } from "../hooks/useSeo.js";
import "./auth.css";

const Register = () => {
  const rootRef = useRef(null);
  const progress = useRef(0);
  const hover = useRef(-1);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  useSeo({
    title: "Register | Ketharti Venture",
    description: "Create an account for the Ketharti Ventures trade portal.",
    path: "/register",
    noindex: true,
  });

  // Lock page to a single viewport with zero scrollbar while on /register
  useEffect(() => {
    const prevTitle = document.title;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.title = "Register | Ketharti Venture";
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

    if (!name.trim()) {
      next.name = "Please enter your name.";
    }

    if (!phone.trim()) {
      next.phone = "Please enter your phone number.";
    }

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
        "UI validated — connect this handler to your authentication API to create the account."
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
          className={`kv-auth-card kv-auth-card--wide${shaking ? " shake" : ""}`}
          onAnimationEnd={() => setShaking(false)}
          aria-labelledby="register-heading"
        >
          <span className="kv-auth-eyebrow kv-auth-anim">
            Export Desk Portal
          </span>
          <h1 id="register-heading" className="kv-auth-title kv-auth-anim">
            Create an Account
          </h1>
          <p className="kv-auth-subtitle kv-auth-anim">
            {/* Register to request quotations, approve samples, and track shipments. */}
          </p>

          <form onSubmit={handleSubmit} noValidate className="kv-auth-form">
            {notice && (
              <div className="kv-auth-notice" role="status">
                {notice}
              </div>
            )}

            <div className="kv-auth-grid kv-auth-anim">
              <div className="kv-auth-field">
                <label htmlFor="register-name" className="kv-auth-label">
                  Full name
                </label>
                <div className="kv-auth-input-wrap">
                  <FiUser className="kv-auth-icon" aria-hidden="true" />
                  <input
                    id="register-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="Your name"
                    className={`kv-auth-input${errors.name ? " has-error" : ""}`}
                  />
                </div>
                {errors.name && (
                  <span className="kv-auth-error">{errors.name}</span>
                )}
              </div>

              <div className="kv-auth-field">
                <label htmlFor="register-phone" className="kv-auth-label">
                  Phone
                </label>
                <div className="kv-auth-input-wrap">
                  <FiPhoneCall className="kv-auth-icon" aria-hidden="true" />
                  <input
                    id="register-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: "" }));
                    }}
                    placeholder="+91 00000 00000"
                    className={`kv-auth-input${errors.phone ? " has-error" : ""}`}
                  />
                </div>
                {errors.phone && (
                  <span className="kv-auth-error">{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="kv-auth-field kv-auth-anim">
              <label htmlFor="register-email" className="kv-auth-label">
                Email address
              </label>
              <div className="kv-auth-input-wrap">
                <FiMail className="kv-auth-icon" aria-hidden="true" />
                <input
                  id="register-email"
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
              <label htmlFor="register-password" className="kv-auth-label">
                Password
              </label>
              <div className="kv-auth-input-wrap">
                <FiLock className="kv-auth-icon" aria-hidden="true" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password)
                      setErrors((prev) => ({ ...prev, password: "" }));
                  }}
                  placeholder="Create a password"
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
{/* 
            <div className="kv-auth-row kv-auth-anim">
              <label className="kv-auth-check">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
            </div> */}

            <button
              type="submit"
              disabled={loading}
              className="kv-auth-submit kv-auth-anim"
            >
              {loading ? (
                <>
                  <span className="kv-auth-spinner" aria-hidden="true" />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <FiArrowRight aria-hidden="true" />
                </>
              )}
            </button>
          </form>

          <div className="kv-auth-footer kv-auth-anim">
            <p style={{ margin: 0 }}>
              Already have an account?{" "}
              <Link to="/login" className="kv-auth-link">
                Sign in
              </Link>
            </p>
            <span className="kv-auth-trust">
              Protected trade portal · Ketharti Ventures Pvt. Ltd.
            </span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Register;
