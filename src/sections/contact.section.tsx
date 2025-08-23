import FoxContactImg from "../assets/fox/fox-contact-form.svg";
import { Container, ThickLine } from "../components";
import { ContactForm } from "../components/Contact";
import { useLanguage } from "../hooks/useLanguage";

export const ContactSection = () => {
  const { t } = useLanguage();

  const heading_prefix = "contact.heading";

  return (
    <div className="bg-yellow">
      <ThickLine />
      <div className="pt-[50px] pb-[120px]">
        <Container>
          <div className="mx-auto text-center flex flex-col items-center gap-[20px] mb-[100px]">
            <div className="text-[36px] font-semibold leading-[44px]">
              {t(`${heading_prefix}.title`)}
            </div>
            <div className="text-[22px] leading-[27px] whitespace-pre-line">
              {t(`${heading_prefix}.description`)}
            </div>
          </div>
          <div className="flex flex-col items-end relative">
            <ContactForm />
            <img
              src={FoxContactImg}
              className="absolute top-[50px] right-[507px] z-1"
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
