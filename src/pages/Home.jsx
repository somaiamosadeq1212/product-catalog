import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="container" style={{ textAlign: "center", color: "white" }}>
            <h1>✨ Discover Your Perfect Choice</h1>

            <p style={{ marginTop: "20px", marginBottom: "25px", fontSize: "18px", opacity: 0.9 }}>
                Explore a curated collection of high-quality products designed to
                match your lifestyle, comfort, and style.
            </p>

            <Link
                to="/products"
                style={{
                    background: "white",
                    color: "#764ba2",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontWeight: "600",
                    transition: "0.3s"
                }}
            >
                Browse Products →
            </Link>
        </div>
    )
}