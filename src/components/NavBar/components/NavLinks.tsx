import { useLanguage } from "../../../hooks/useLanguage";

export const NavLinks = () => {
  const { t } = useLanguage();
  const nav_links = t("navbar.links") as string[];

  return (
    <div className="flex flex-col lg:flex-row lg:items-center items-start md:gap-[25px] gap-[30px]">
      {nav_links.map((caption, idx) => (
        <a
          key={idx}
          className="whitespace-nowrap cursor-pointer p-1 text-[18px] leading-[22px] font-medium md:text-[20px] md:leading-[24px] lg:font-semibold lg:text-[15px] lg:leading-[18px] text-black hover:text-accent transition-colors"
        >
          {caption}
        </a>
      ))}
    </div>
  );
};
