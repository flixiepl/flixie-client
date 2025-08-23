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
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-[20px]">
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
          <div className="flex gap-[50px] items-center pt-[5px] font-light">
            <a href="">{footer_links[0]}</a>
            <a href="">{footer_links[1]}</a>
            <a href="">{footer_links[2]}</a>
            <a href="">{footer_links[3]}</a>
            <a href="">{footer_links[4]}</a>
          </div>
          <div className="flex flex-col gap-[5px] items-end text-end">
            <div className="text-[24px] font-semibold leading-[29px]">
              +48 792 324 941
            </div>
            <div className="max-w-[230px] leading-[20px]">
              {t("footer.info")}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
