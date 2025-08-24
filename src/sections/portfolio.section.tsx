import Portfolio1After from "../assets/portfolio/1/after.svg";
import Portfolio1Before from "../assets/portfolio/1/before.svg";
import Portfolio2After from "../assets/portfolio/2/after.svg";
import Portfolio2Before from "../assets/portfolio/2/before.svg";
import Portfolio3After from "../assets/portfolio/3/after.svg";
import Portfolio3Before from "../assets/portfolio/3/before.svg";
import Portfolio4After from "../assets/portfolio/4/after.svg";
import Portfolio4Before from "../assets/portfolio/4/before.svg";
import Portfolio5After from "../assets/portfolio/5/after.svg";
import Portfolio5Before from "../assets/portfolio/5/before.svg";
import Portfolio6After from "../assets/portfolio/6/after.svg";
import Portfolio6Before from "../assets/portfolio/6/before.svg";
import PortfolioCursor from "../assets/portfolio/cursor.svg";
import { ThinLine } from "../components";
import { PortfolioItem } from "../components/Portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { useLanguage } from "../hooks/useLanguage";

export const PortfolioSection = () => {
  const { t } = useLanguage();

  const heading_prefix = "portfolio.heading";
  const item_labels: string[] = t("portfolio.item-labels");
  const item_description: string = t("portfolio.item-description");

  const images: { after: string; before: string }[] = [
    { after: Portfolio1After, before: Portfolio1Before },
    { after: Portfolio2After, before: Portfolio2Before },
    { after: Portfolio3After, before: Portfolio3Before },
    { after: Portfolio4After, before: Portfolio4Before },
    { after: Portfolio5After, before: Portfolio5Before },
    { after: Portfolio6After, before: Portfolio6Before },
  ];
  const image_cursor = PortfolioCursor;

  return (
    <div id="portfolio">
      <SectionHeading
        title={t(`${heading_prefix}.title`)}
        description={{
          regular: t(`${heading_prefix}.description.regular`),
          accent: t(`${heading_prefix}.description.accent`),
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] md:gap-[50px]">
        {item_labels.map((label, idx) => {
          return (
            <PortfolioItem
              key={idx}
              label={label}
              description={item_description}
              images={{ ...images[idx], cursor: image_cursor }}
            />
          );
        })}
      </div>
      <ThinLine />
    </div>
  );
};
