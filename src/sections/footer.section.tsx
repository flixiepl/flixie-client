import LogoWhiteImg from "../assets/logo/logo-white.svg";
import SocialInstaImg from "../assets/social/social-insta.svg";
import SocialTiktokImg from "../assets/social/social-tiktok.svg";
import { Container } from "../components";
import { SocialItem } from "../components/Footer";
import { useLanguage } from "../hooks/useLanguage";

export const FooterSection = () => {
  const { t } = useLanguage();

  const socials = [
    {
      img: SocialInstaImg,
      link: "https://www.instagram.com/flixie.pl",
      description: "PL",
    },
    {
      img: SocialInstaImg,
      link: "https://www.instagram.com/flixie.clean",
      description: "RU",
    },
    {
      img: SocialTiktokImg,
      link: "",
    },
  ];
  const footer_links: { label: string; id_target: string }[] =
    t("footer.links");

  return (
    <div className="bg-[#2F2D29] text-white pt-[30px] pb-[25px] md:pt-[50px]">
      <Container>
        <div className="flex flex-col gap-[30px] md:gap-[15px]">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-[20px] md:gap-[0px]">
            <div className="flex flex-col items-center md:items-start gap-[15px] mb-[40px] md:mb-0">
              <a href="/">
                <img src={LogoWhiteImg} className="w-[100px]" />
              </a>
              <div className="flex gap-[10px] items-start">
                {socials.map((s, idx) => (
                  <SocialItem
                    key={idx}
                    img={s.img}
                    link={s.link}
                    description={s.description}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap lg:justify-center lg:flex flex-col md:hidden lg:flex-row gap-[25px] lg:gap-x-[50px] lg:gap-y-[20px] items-center font-light text-[16px] leading-[20px] mx-[25px] mb-[40px] md:mb-0">
              {footer_links.map((link, idx) => (
                <a href={`#${link.id_target}`} key={idx}>
                  {link.label}
                </a>
              ))}
            </div>

            <div className="text-center md:text-right">
              <div className="text-[22px] md:text-[26px] font-semibold leading-[29px] mb-[5px]">
                +48 792 324 941
              </div>
              <div className="max-w-[270px] leading-[20px] text-[14px] md:text-[16px] font-light">
                {t("footer.info")}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
