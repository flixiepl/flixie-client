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
      <div
        id="contact"
        className="pt-[30px] pb-[50px] md:pt-[50px] md:pb-[120px]"
      >
        <Container>
          <div className="mx-auto text-center flex flex-col items-center gap-[20px] md:gap-[10px] mb-[50px] md:mb-[100px]">
            <div className="font-semibold text-[20px] leading-[24px] md:text-[32px] md:leading-[44px]">
              {t(`${heading_prefix}.title`)}
            </div>
            <div className="text-[18px] leading-[27px] whitespace-pre-line">
              {t(`${heading_prefix}.description`)}
            </div>
          </div>
          <div className="flex flex-col items-center lg:items-end relative">
            <ContactForm />
            <img
              src={FoxContactImg}
              className="absolute top-[50px] lg:right-[340px] xl:right-[400px] 2xl:right-[480px] z-10 hidden lg:block"
            />
          </div>
        </Container>
      </div>
    </div>
  );
};
