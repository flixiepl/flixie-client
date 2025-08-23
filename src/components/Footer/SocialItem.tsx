interface Props {
  img: string;
  link: string;
  description?: string;
}

export const SocialItem = ({ img, link, description }: Props) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <a href={link} target="_blank" className="p-[2px]">
        <img src={img} className="w-[32px] h-[32px]" />
      </a>
      <div>{description}</div>
    </div>
  );
};
