import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface DropdownItem {
  title: string;
  href: string;
}

interface Props {
  title: string;
  items: DropdownItem[];
  dark?: boolean;
}

const NavDropdown = ({ title, items, dark = true }: Props) => {
  return (
    <div className="group relative">
      <button
        className={`flex items-center gap-1 text-[15px] font-medium transition ${
          dark
            ? "text-slate-700 hover:text-yellow-500"
            : "text-white hover:text-yellow-300"
        }`}
      >
        {title}

        <ChevronDown
          size={16}
          className="transition group-hover:rotate-180"
        />
      </button>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="invisible absolute left-0 mt-4 w-64 rounded-xl bg-white shadow-xl group-hover:visible"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="block px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-yellow-500"
          >
            {item.title}
          </Link>
        ))}
      </motion.div>
    </div>
  );
};

export default NavDropdown;