import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
    marginRight: "25px",
    textDecoration: "none",
    color: isActive ? "#ffffff" : "#e0e0e0",
    fontWeight: isActive ? "600" : "400",
    padding: "6px 0",
    borderBottom: isActive ? "2px solid white" : "2px solid transparent",
    transition: "0.3s ease",
});

export default function Navbar() {
    return (
        <nav>
            <NavLink to='/' style={linkStyle} end>Home</NavLink>
            <NavLink to='/products' style={linkStyle}>Products</NavLink>
        </nav>
    );
}