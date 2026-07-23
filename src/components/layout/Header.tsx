import { useState } from "react";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

import { navigation } from "../../constants/navigation";
import MobileMenu from "./MobileMenu";
import logo from "../../assets/logo.webp";
import useScroll from "../../hooks/useScroll";

const Header = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useScroll(); // keep your hook if it manages header behavior

    const handleNavigation = (item: any) => {
        // Pages
        if (item.path) {
            navigate(item.path);

            // If it's Home, scroll to top
            if (item.path === "/") {
                setTimeout(() => {
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                    });
                }, 100);
            }

            return;
        }

        // Sections on Home
        if (location.pathname === "/") {
            const section = document.getElementById(item.id);

            if (section) {
                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        } else {
            navigate(`/#${item.id}`);
        }
    };

    return (
        <>
            <motion.header
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 left-0 right-0 z-50 bg-primary text-white shadow-sm"
            >
                <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between px-6 lg:px-10">
                    {/* Logo */}
                    <button
                        onClick={() => {
                            navigate("/");

                            setTimeout(() => {
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                });
                            }, 100);
                        }}
                        className="cursor-pointer"
                    >
                        <img
                            src={logo}
                            alt="CACS"
                            className="h-12 w-auto"
                        />
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-8 lg:flex">
                        {navigation.map((item) => (
                            <button
                                key={item.title}
                                onClick={() => handleNavigation(item)}
                                className="cursor-pointer text-[15px] font-medium text-white transition hover:text-[#D4A017]"
                            >
                                {item.title}
                            </button>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="hidden lg:flex">
                        <button
                            className="rounded-xl bg-[#D4A017] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#BE8C13]"
                        >
                            Demande d'adhésion
                        </button>
                    </div>

                    {/* Mobile */}
                    <button
                        onClick={() => setOpen(true)}
                        className="lg:hidden"
                    >
                        <Menu size={26} />
                    </button>
                </div>
            </motion.header>

            <MobileMenu
                open={open}
                onClose={() => setOpen(false)}
            />
        </>
    );
};

export default Header;