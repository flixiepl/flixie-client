import FoxWelcomeImg from "../assets/fox/fox-welcome.svg";
import LineImg from "../assets/line.svg";
import { Container, ThickLine } from "../components";
import { Navbar } from "../components/NavBar";
import { useLanguage } from "../hooks/useLanguage";

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-yellow pt-[30px]">
      <Container>
        <Navbar />
        <div>
          <div className="text-[46px] font-semibold mb-[40px] max-w-[800px] leading-[56px]">
            {t("hero.title")}
          </div>
          <div className="mb-[40px] max-w-[550px] text-[16px] leading-[19px]">
            {t("hero.description")}
          </div>
          <div className="pb-[150px] relative">
            <button className="text-white bg-accent px-[14px] py-[15px] rounded-[10px] font-medium leading-[19px]">
              {t("hero.btn")}
            </button>
            <div className="flex gap-1.5 items-start absolute top-[50px] left-[245px]">
              <img src={LineImg} className="mt-1" />
              <div className="max-w-[230px] leading-[19px]">
                {t("hero.btn-description")} <b>{t("insta")}</b>
              </div>
            </div>
          </div>
          <img
            src={FoxWelcomeImg}
            className="absolute bottom-[-17px] right-[-10px] rotate-1 h-[480px]"
          />
        </div>
      </Container>
      <ThickLine />
    </div>
  );
};
