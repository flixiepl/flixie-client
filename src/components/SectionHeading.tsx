interface Props {
  title: string;
  description: {
    regular: string;
    accent: string;
  };
}

export const SectionHeading = ({ title, description }: Props) => {
  return (
    <div className="flex flex-col gap-[5px] mb-[25px] md:gap-[15px] md:mb-[60px]">
      <div className="font-medium text-[16px] leading-[19px] md:text-[24px] md:leading-[29px]">
        {title}
      </div>
      <div className="font-semibold text-[22px] leading-[27px] md:text-[36px] md:leading-[44px]">
        {description.regular}{" "}
        <span className="text-accent">{description.accent}</span>
      </div>
    </div>
  );
};
