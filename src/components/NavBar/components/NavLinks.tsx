import { useLanguage } from "../../../hooks/useLanguage";

export const NavLinks = () => {
  const { t } = useLanguage();

  const nav_links = t("navbar.links") as string[];

  return (
    <div className="flex items-center gap-[25px]">
      {nav_links.map((caption, idx) => (
        <a
          key={idx}
          className="font-semibold leading-[18px] whitespace-nowrap cursor-pointer p-1"
        >
          {caption}
        </a>
      ))}
    </div>
  );
};
