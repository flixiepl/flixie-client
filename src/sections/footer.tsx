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
  const footer_links: string[] = t("footer.links");

  return (
    <div className="bg-[#2F2D29] text-white pt-[50px] pb-[25px]">
      <Container>
        <div className="flex flex-col gap-[15px]">
          <div className="flex justify-between items-center">
            <a href="/">
              <img src={LogoWhiteImg} className="w-[100px]" />
            </a>
            <div className="flex gap-[50px] items-center pt-[5px] font-light">
              <a href="">{footer_links[0]}</a>
              <a href="">{footer_links[1]}</a>
              <a href="">{footer_links[2]}</a>
              <a href="">{footer_links[3]}</a>
              <a href="">{footer_links[4]}</a>
            </div>
            <div className="text-[26px] font-semibold leading-[29px]">
              +48 792 324 941
            </div>
          </div>
          <div className="flex justify-between items-center">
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
            <div className="max-w-[270px] leading-[20px] text-right">
              {t("footer.info")}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
