import { useLanguage } from "../../../hooks/useLanguage";

interface Props {
  isMobileMenuOpen?: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
}

export const NavLinks = ({ isMobileMenuOpen, setIsMobileMenuOpen }: Props) => {
  const { t } = useLanguage();
  const nav_links: { label: string; id_target: string }[] = t("navbar.links");

  return (
    <div className="flex flex-col lg:flex-row lg:items-center items-start md:gap-[25px] gap-[30px]">
      {nav_links.map((link, idx) => (
        <a
          key={idx}
          href={`#${link.id_target}`}
          onClick={() => setIsMobileMenuOpen(false)}
          className={`whitespace-nowrap cursor-pointer p-1 text-[18px] leading-[22px] font-medium md:text-[20px] md:leading-[24px] lg:font-semibold lg:text-[15px] lg:leading-[18px] text-black hover:!text-accent transition-colors duration-300 ${
            isMobileMenuOpen && "w-full"
          }`}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
};
