import { ThinLine } from "../components";
import { Advantage } from "../components/AboutUs";
import { SectionHeading } from "../components/SectionHeading";
import { useLanguage } from "../hooks/useLanguage";

export const AboutUsSection = () => {
  const { t } = useLanguage();

  const advantages: { title: string; description: string }[] = t(
    "about-us.advantages"
  );

  return (
    <div>
      <SectionHeading
        title={t("about-us.heading.title")}
        description={{
          regular: t("about-us.heading.description.regular"),
          accent: t("about-us.heading.description.accent"),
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
