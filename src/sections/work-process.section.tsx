import { ThinLine } from "../components";
import { SectionHeading } from "../components/SectionHeading";
import { WorkStep } from "../components/WorkProcess";
import { useLanguage } from "../hooks/useLanguage";

export const WorkProcessSection = () => {
  const { t } = useLanguage();

  const heading_prefix = "work-process.heading";
  const work_steps: { title: string; description: string }[] =
    t("work-process.steps");

  return (
    <div>
      <SectionHeading
        title={t(`${heading_prefix}.title`)}
        description={{
          regular: t(`${heading_prefix}.description.regular`),
          accent: t(`${heading_prefix}.description.accent`),
        }}
      />
      <div className="flex gap-[80px] items-center border-[1px] border-[#3BBAA8] rounded-[20px] p-[40px] w-fit mx-auto">
        <div className="flex flex-col gap-[35px] max-w-[400px]">
          {work_steps.map((step, idx) => {
            return (
              <WorkStep
                key={idx}
                number={`0${idx + 1}`}
                title={step.title}
                description={step.description}
              />
            );
          })}
          <div className="font-light italic text-[14px] leading-[17px]">
            {t("work-process.time-duration")}
          </div>
        </div>
        <div className="w-[600px] h-[420px] rounded-[20px] border-[1px] border-[#3BBAA8]"></div>
      </div>
      <ThinLine />
    </div>
  );
};
