import { useEffect, useState } from "react";
import CloseIcon from "../../assets/close.svg";
import LogoBlackImg from "../../assets/logo/logo-black.svg";
import { useLanguage } from "../../hooks/useLanguage";
import { languages } from "../../locales";
import { NavLinks, NavSelect } from "./";

export const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Блокируем скролл когда меню открыто
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Очищаем при размонтировании компонента
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <div className="bg-[rgba(255,255,255,0.45)] shadow-header rounded-[18px] max-w-[1300px] mb-[100px] sm:mb-[120px] lg:mb-[150px] xl:mb-[170px] mx-auto relative">
        <div className="flex items-center justify-between pl-[40px] px-[8px] py-[12px] lg:py-[8px]">
          <a href="/">
            <img src={LogoBlackImg} className="max-h-[24px]" />
          </a>

          {/* Desktop NavLinks */}
          <div className="hidden lg:block">
            <NavLinks setIsMobileMenuOpen={setIsMobileMenuOpen} />
          </div>

          {/* Desktop controls */}
          <div className="hidden lg:flex items-center gap-[15px]">
            <NavSelect />
            <a
              href={`#${t("navbar.btn.id_target")}`}
              className="px-[30px] py-[8px] text-white bg-accent rounded-[11px] font-medium"
            >
              {t("navbar.btn.label")}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex flex-col gap-1 p-2"
          >
            <span
              className={`w-6 h-0.5 bg-black transition-transform ${
                isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-black transition-opacity ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-6 h-0.5 bg-black transition-transform ${
                isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
              }`}
            ></span>
          </button>
        </div>

        <div className="absolute bottom-[-25px] left-0 right-0 md:left-auto md:right-[20px]">
          <div className="flex justify-center lg:justify-end text-[14px] leading-[15px] font-semibold gap-[20px] items-center">
            <div>{t("navbar.info.time")}</div>
            <div className="hidden md:block h-[13px] w-[1px] bg-[#1E1E1E]"></div>
            <div>{t("navbar.info.phone")}</div>
          </div>
        </div>
      </div>

      {/* Fullscreen Mobile Menu Popup */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-50 flex flex-col p-[25px] pt-[25px]">
          {/* Header with close button */}
          <div className="flex items-center justify-end mb-[30px] md:mb-[50px]">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-[40px] h-[40px] flex items-center justify-center"
            >
              <img src={CloseIcon} className="w-[20px]" />
            </button>
          </div>

          {/* Menu Content */}
          <div className="flex flex-1 flex-col">
            <NavLinks
              isMobileMenuOpen={isMobileMenuOpen}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
            <div className="mt-[30px] flex flex-col gap-[5px]">
              {languages.map(({ code, name }) => (
                <button
                  key={code}
                  onClick={() => setLanguage(code)}
                  className={`text-left text-[18px] leading-[22px] font-medium w-full py-[12px] px-[15px] rounded-[5px] ${
                    language === code
                      ? " bg-[rgba(115,219,202,0.2)]"
                      : "bg-white"
                  }`}
                >
                  <div
                    className={`${
                      language === code
                        ? "text-accent bg-black"
                        : "text-gray-400"
                    }`}
                  >
                    {name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Button */}
          <div className="flex justify-center">
            <a
              href={`#${t("navbar.btn.id_target")}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-16 py-3 text-white bg-accent rounded-[11px] font-medium"
            >
              {t("navbar.btn.label")}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
