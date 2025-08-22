import LogoBlackImg from "../../assets/logo/logo-black.svg";
import { useLanguage } from "../../hooks/useLanguage";
import { NavLinks, NavSelect } from "./";

export const Navbar = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-[rgba(255,255,255,0.45)] shadow-header rounded-[18px] max-w-[1300px] mb-[170px] mx-auto">
      <div className="p-[8px] pl-[40px] flex items-center justify-between">
        <img src={LogoBlackImg} className="max-h-[24px] " />
        <NavLinks />
        <div className="flex items-center gap-[15px]">
          <NavSelect />
          <button className="px-[30px] py-[8px] text-white bg-accent rounded-[11px] font-medium">
            {t("navbar.btn")}
          </button>
        </div>
      </div>
    </div>
  );
};
