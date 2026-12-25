import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import error from "../assets/error1.jpeg";

const Error = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const prev = document.title;
    document.title = "404 - Page Not Found | Ketharti Venture";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <PageHead
      standalone
      src={error}
      style={{
        minHeight: "100dvh",
        alignItems: "center",
        paddingTop: "40px",
        paddingBottom: "40px",
      }}
    >
      <div className="flex flex-col items-center text-center mx-auto">
        <span
          style={{
            display: "inline-block",
            width: "40px",
            height: "1.5px",
            background: "#ecca74",
            marginBottom: "18px",
          }}
        />
        <h1
          style={{
            fontSize: "clamp(4.5rem, 12vw, 6rem)",
            lineHeight: 1,
            letterSpacing: "0.06em",
            textShadow: "0 12px 40px rgba(0, 8, 28, 0.75)",
          }}
        >
          404
        </h1>
        <p
          style={{
            marginTop: "14px",
            fontSize: "0.9rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#ecca74",
            fontWeight: 500,
          }}
        >
          Page Not Found
        </p>
        <p
          style={{
            marginTop: "12px",
            fontSize: "0.95rem",
            color: "#c8cfe2",
            maxWidth: "40ch",
          }}
        >
          The page you are looking for may have been moved or no longer exists.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn btn-gold"
          style={{ marginTop: "28px" }}
        >
          <span style={{ fontSize: "0.95rem" }}>Back to home</span>
        </button>
      </div>
    </PageHead>
  );
};

export default Error;
