import { Link, Outlet } from "react-router-dom";

export default function Products() {
    return (
        <div className="container">
            <h1 style={{ color: "white" }}>Products</h1>
            <p style={{ fontSize: "18px", marginTop: "20px", color: "white", opacity: 0.9 }}>Browse our available products</p>

            <Outlet />

        </div>
    )
}