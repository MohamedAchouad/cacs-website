import { useNavigate } from "react-router-dom";

import {
    ArrowUp,
    MapPin,
    Mail,
    Phone,
} from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
} from "react-icons/fa";


import logo from "../../assets/logo.webp";

const Footer = () => {
    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const navigate = useNavigate();

    return (
        <footer
            id="contact"
            className="relative overflow-hidden rounded-t-[60px] bg-[#0D3B66] text-white"
        >
            <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4A017]/10 blur-3xl" />
            <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6 py-20">

                <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr]">

                    {/* Logo */}

                    <div>

                        <img
                            src={logo}
                            alt="CACS"
                            className="h-16"
                        />

                        <p className="mt-8 max-w-md leading-8 text-slate-300">
                            La Chambre Africaine de Commerce et de Services
                            favorise les échanges économiques entre le Maroc
                            et les pays africains et accompagne les entreprises
                            dans leur développement.
                        </p>

                        <div className="mt-8 flex gap-4">

                            <a
                                href="#"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:bg-[#D4A017]"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:bg-[#D4A017]"
                            >
                                <FaLinkedinIn />
                            </a>

                            <a
                                href="#"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:bg-[#D4A017]"
                            >
                                <FaInstagram />
                            </a>

                        </div>

                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="mb-8 text-xl font-semibold">
                            Navigation
                        </h3>

                        <div className="flex flex-col gap-4 text-slate-300">

                            <button
                                onClick={() => navigate("/")}
                                className="w-fit cursor-pointer text-left transition-colors hover:text-white"
                            >
                                Accueil
                            </button>

                            <button
                                onClick={() => navigate("/about#apropos")}
                                className="w-fit cursor-pointer text-left transition-colors hover:text-white"
                            >
                                À propos
                            </button>

                            <button
                                onClick={() => navigate("/#missions")}
                                className="w-fit cursor-pointer text-left transition-colors hover:text-white"
                            >
                                Nos missions
                            </button>

                            <button
                                onClick={() => navigate("/#services")}
                                className="w-fit cursor-pointer text-left transition-colors hover:text-white"
                            >
                                Nos services
                            </button>

                            <button
                                onClick={() => navigate("/#africa-business-day")}
                                className="w-fit cursor-pointer text-left transition-colors hover:text-white"
                            >
                                Africa Business Day
                            </button>

                            <button
                                onClick={() => navigate("/#partenaires")}
                                className="w-fit cursor-pointer text-left transition-colors hover:text-white"
                            >
                                Nos partenaires
                            </button>

                        </div>
                    </div>

                    {/* Contact */}

                    <div>

                        <h3 className="mb-8 text-xl font-semibold">
                            Contact
                        </h3>

                        <div className="space-y-7">

                            <div className="flex gap-4">

                                <MapPin className="mt-1 text-[#D4A017]" />

                                <p className="leading-7 text-slate-300">
                                    Av Mohamed Fadel Semlali
                                    <br />
                                    Hay Rahma
                                    <br />
                                    Dakhla - Maroc
                                </p>

                            </div>

                            <div className="flex gap-4">

                                <Mail className="text-[#D4A017]" />

                                <a
                                    href="mailto:cacsafrica.dakhla@gmail.com"
                                    className="hover:text-white"
                                >
                                    cacsafrica.dakhla@gmail.com
                                </a>

                            </div>

                            <div className="flex gap-4">

                                <Phone className="text-[#D4A017]" />

                                <a
                                    href="tel:+212663632455"
                                    className="hover:text-white"
                                >
                                    +212 663 632 455
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">

                    <p className="text-sm text-slate-400">
                        © {new Date().getFullYear()} Chambre Africaine de Commerce et de Services.
                        Tous droits réservés.
                    </p>

                    <button
                        onClick={scrollTop}
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4A017] transition hover:scale-110"
                    >
                        <ArrowUp size={20} />
                    </button>

                </div>

            </div>
        </footer>
    );
};

export default Footer;