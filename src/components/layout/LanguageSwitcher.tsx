import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm">
      <Globe className="h-4 w-4 text-slate-600" />

      <button
        onClick={() => changeLanguage("fr")}
        className={`text-sm font-medium transition ${
          i18n.language === "fr"
            ? "text-yellow-600"
            : "text-slate-600 hover:text-yellow-600"
        }`}
      >
        FR
      </button>

      <span className="text-gray-300">|</span>

      <button
        onClick={() => changeLanguage("en")}
        className={`text-sm font-medium transition ${
          i18n.language === "en"
            ? "text-yellow-600"
            : "text-slate-600 hover:text-yellow-600"
        }`}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;