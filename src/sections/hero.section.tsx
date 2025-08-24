import FoxWelcomeImg from "../assets/fox/fox-welcome.svg";
import LineImg from "../assets/line.svg";
import { Container, ThickLine } from "../components";
import { Navbar } from "../components/NavBar";
import { useLanguage } from "../hooks/useLanguage";

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-yellow pt-[20px] lg:pt-[30px]">
      <Container>
        <Navbar />
        <div className="flex flex-col items-center md:items-start">
          <div className="md:text-[46px] font-semibold mb-[30px] md:mb-[40px] 2xl:max-w-[750px] xl:max-w-[700px] lg:max-w-[600px] text-center md:text-left text-[30px] leading-[36px] md:leading-[56px]">
            {t("hero.title")}
          </div>
          <div className="mb-[90px] md:mb-[40px] max-w-[550px] text-[16px] leading-[19px] text-center md:text-left">
            {t("hero.description")}
          </div>
          <div className="pb-[130px] md:pb-[150px] relative">
            <button className="text-white bg-accent px-[14px] py-[15px] rounded-[10px] font-medium leading-[19px]">
              {t("hero.btn")}
            </button>
            <div className="flex gap-1.5 absolute md:top-[50px] md:left-[245px] left-4 top-[60px] text-center w-fit">
              <img src={LineImg} className="mt-1 hidden md:block" />
              <div className="w-[250px] leading-[19px]">
                {t("hero.btn-description")} <b>{t("insta")}</b>
              </div>
            </div>
          </div>
          <img
            src={FoxWelcomeImg}
            className="hidden absolute bottom-[-17px] 2xl:right-[-10px] rotate-1 2xl:h-[480px] xl:h-[450px] xl:right-[60px] lg:h-[420px] lg:right-[20px] lg:block"
          />
        </div>
      </Container>
      <ThickLine />
    </div>
  );
};
