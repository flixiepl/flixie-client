import { ThinLine } from "../components";
import { Advantage } from "../components/AboutUs";
import { SectionHeading } from "../components/SectionHeading";
import { useLanguage } from "../hooks/useLanguage";

export const AboutUsSection = () => {
  const { t } = useLanguage();

  const heading_prefix = "about-us.heading";
  const advantages: { title: string; description: string }[] = t(
    "about-us.advantages"
  );

  return (
    <div>
      <SectionHeading
        title={t(`${heading_prefix}.title`)}
        description={{
          regular: t(`${heading_prefix}.description.regular`),
          accent: t(`${heading_prefix}.description.accent`),
        }}
      />
      <div className="flex items-start gap-[20px]">
        {advantages.map((a, idx) => (
          <Advantage
            key={idx}
            number={`0${idx + 1}`}
            title={a.title}
            description={a.description}
          />
        ))}
      </div>
      <ThinLine />
    </div>
  );
};
