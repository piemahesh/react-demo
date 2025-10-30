import { Link } from "react-router-dom";

export default function Navbar(props) {
  const { color, ...rest } = props;

  const links = [
    { name: "Home", to: "/" },
    { name: "Contact", to: "/contactus" },
    { name: "About", to: "/about" },
    { name: "Career", to: "/career" },
    { name: "Placement", to: "/placement" },
  ];
  return (
    <nav className="bg-white">
      <ul className="flex justify-between items-center border p-4 border-rose-500  ">
        {links.map((link) => (
          <Link
            to={link.to}
            key={link.name}
            className=" text-slate-600 transition-all duration-500 border-transparent border-b-2 hover:border-slate-600"
          >
            {link.name}
          </Link>
        ))}
      </ul>
    </nav>
  );
}
