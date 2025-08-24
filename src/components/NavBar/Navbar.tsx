import { useState } from "react";
import LogoBlackImg from "../../assets/logo/logo-black.svg";
import { useLanguage } from "../../hooks/useLanguage";
import { NavLinks, NavSelect } from "./";

export const Navbar = () => {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-[rgba(255,255,255,0.45)] shadow-header rounded-[18px] max-w-[1300px] mb-[100px] sm:mb-[120px] lg:mb-[150px] xl:mb-[170px] mx-auto relative">
        <div className="flex items-center justify-between pl-[40px] px-[8px] py-[12px] lg:py-[8px]">
          <img src={LogoBlackImg} className="max-h-[24px]" />

          {/* Desktop NavLinks */}
          <div className="hidden lg:block">
            <NavLinks />
          </div>

          {/* Desktop controls */}
          <div className="hidden lg:flex items-center gap-[15px]">
            <NavSelect />
            <button className="px-[30px] py-[8px] text-white bg-accent rounded-[11px] font-medium">
              {t("navbar.btn")}
            </button>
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

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white rounded-b-[18px] p-4 shadow-lg">
            <div className="flex flex-col gap-4">
              <NavLinks />
              <div className="flex items-center justify-between pt-4 border-t">
                <NavSelect />
                <button className="px-[20px] py-[8px] text-white bg-accent rounded-[11px] font-medium text-sm">
                  {t("navbar.btn")}
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="absolute bottom-[-25px] left-0 right-0 md:left-auto md:right-[20px]">
          <div className="flex justify-center lg:justify-end text-[14px] leading-[15px] font-semibold gap-[20px] items-center">
            <div>{t("navbar.info.time")}</div>
            <div className="h-[13px] w-[1px] bg-[#1E1E1E]"></div>
            <div>{t("navbar.info.phone")}</div>
          </div>
        </div>
      </div>
    </>
  );
};
