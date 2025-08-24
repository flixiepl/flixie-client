import ServiceItemImg1 from "../assets/services/services-1.svg";
import ServiceItemImg2 from "../assets/services/services-2.svg";
import ServiceItemImg3 from "../assets/services/services-3.svg";
import ServiceItemImg4 from "../assets/services/services-4.svg";
import ServiceItemImg5 from "../assets/services/services-5.svg";
import { ThinLine } from "../components";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceItem } from "../components/Services";
import { useLanguage } from "../hooks/useLanguage";

export const ServicesSection = () => {
  const { t } = useLanguage();

  const heading_prefix = "services.heading";
  const services: { title: string; description: string }[] =
    t("services.items");
  const images = [
    ServiceItemImg1,
    ServiceItemImg2,
    ServiceItemImg3,
    ServiceItemImg4,
    ServiceItemImg5,
  ];

  return (
    <div id="services">
      <SectionHeading
        title={t(`${heading_prefix}.title`)}
        description={{
          regular: t(`${heading_prefix}.description.regular`),
          accent: t(`${heading_prefix}.description.accent`),
        }}
      />
      <div className="flex flex-wrap justify-center gap-[20px] md:flex-row flex-col mx-[10px] md:mx-auto">
        {services.map((a, idx) => (
          <ServiceItem
            key={idx}
            title={a.title}
            description={a.description}
            img={images[idx]}
          />
        ))}
      </div>
      <ThinLine />
    </div>
  );
};
