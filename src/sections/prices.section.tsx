import Prices1 from "../assets/prices/prices-1.svg";
import Prices2 from "../assets/prices/prices-2.svg";
import Prices3 from "../assets/prices/prices-3.svg";
import Prices4 from "../assets/prices/prices-4.svg";
import Prices5 from "../assets/prices/prices-5.svg";
import Prices6 from "../assets/prices/prices-6.svg";
import Prices7 from "../assets/prices/prices-7.svg";
import Prices8 from "../assets/prices/prices-8.svg";
import Prices9 from "../assets/prices/prices-9.svg";
import { PriceItem } from "../components/Prices";
import { SectionHeading } from "../components/SectionHeading";
import { useLanguage } from "../hooks/useLanguage";

export const PricesSection = () => {
  const { t } = useLanguage();

  const heading_prefix = "prices.heading";
  const items: { label: string; price: string }[] = t("prices.items");
  const description: string = t("prices.description");

  const images: string[] = [
    Prices1,
    Prices2,
    Prices3,
    Prices4,
    Prices5,
    Prices6,
    Prices7,
    Prices8,
    Prices9,
  ];

  return (
    <div className="pb-[5px]" id="prices">
      <SectionHeading
        title={t(`${heading_prefix}.title`)}
        description={{
          regular: t(`${heading_prefix}.description.regular`),
          accent: t(`${heading_prefix}.description.accent`),
        }}
      />
      <div className="flex flex-wrap justify-center gap-y-[30px] sm:gap-y-[40px] md:gap-y-[80px] max-w-[1200px] mx-auto">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="w-1/2 md:w-1/3 flex justify-center px-[10px] md:px-[50px]"
          >
            <PriceItem
              label={item.label}
              price={item.price}
              img={images[idx]}
            />
          </div>
        ))}
      </div>
      <div className="italic text-center mt-[100px]">{description}</div>
    </div>
  );
};
