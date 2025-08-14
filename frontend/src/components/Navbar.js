import { FaRegHeart } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">Instagram</h1>
      <div className="nav-icons">
        <FaRegHeart size={22} />
        <FiSend size={22} />
      </div>
    </nav>
  );
}
