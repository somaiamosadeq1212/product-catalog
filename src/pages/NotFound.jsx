import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1 style={{ fontSize: "48px" }}>404</h1>
      <h2>Page Not Found</h2>
      <p>
        The page you are looking for does not exist or has been moved.
      </p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          textDecoration: "none",
          borderRadius: "6px",
        }}
      >
        Go Back Home
      </Link>
    </div>
  );
}