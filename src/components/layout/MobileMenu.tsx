import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { navigation } from "../../constants/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const MobileMenu = ({ open, onClose }: MobileMenuProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (item: any) => {
    onClose();

    // Pages (Accueil, Events)
    if (item.path) {
      navigate(item.path);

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
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50"
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed right-0 top-0 z-50 flex h-screen w-80 flex-col bg-white p-6"
          >
            <div className="mb-10 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                CASA AFRICA
              </h2>

              <button onClick={onClose}>
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {navigation.map((item) => (
                <button
                  key={item.title}
                  onClick={() => handleNavigation(item)}
                  className="text-left text-base font-medium text-slate-700 transition hover:text-[#D4A017]"
                >
                  {item.title}
                </button>
              ))}
            </nav>

            <button
              className="mt-auto rounded-lg bg-[#D4A017] py-3 font-medium text-white transition hover:bg-[#B8860B]"
            >
              Demande d'adhésion
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;