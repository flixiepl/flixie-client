interface Props {
  title: string;
  description: {
    regular: string;
    accent: string;
  };
}

export const SectionHeading = ({ title, description }: Props) => {
  return (
    <div className="flex flex-col gap-[15px] mb-[40px]">
      <div className="text-[24px] font-medium leading-[29px]">{title}</div>
      <div className="text-[36px] font-semibold leading-[44px]">
        {description.regular}{" "}
        <span className="text-accent">{description.accent}</span>
      </div>
    </div>
  );
};
