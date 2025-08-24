import { useLanguage } from "../../../hooks/useLanguage";

export const NavLinks = () => {
  const { t } = useLanguage();
  const nav_links = t("navbar.links") as string[];

  return (
    <div className="flex md:flex-row flex-col md:items-center items-start md:gap-[25px] gap-3">
      {nav_links.map((caption, idx) => (
        <a
          key={idx}
          className="font-semibold leading-[18px] whitespace-nowrap cursor-pointer p-1 md:text-base text-[15px]"
        >
          {caption}
        </a>
      ))}
    </div>
  );
};
