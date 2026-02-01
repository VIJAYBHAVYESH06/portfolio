import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800">
      <Link to="/" className="text-xl font-bold tracking-wide">
        Vijay Bhavyesh
      </Link>

      <div className="space-x-6 text-gray-300">
        <a
          href="https://www.linkedin.com/in/vijay-bhavyesh-koduri-16a256293"
          target="_blank"
          className="hover:text-white transition"
        >
          LinkedIn
        </a>
      </div>
    </nav>
  );
}
