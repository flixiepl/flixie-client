import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const SectionContainer = ({ children }: Props) => {
  return <div className="py-[30px] md:pt-[50px] md:pb-[70px]">{children}</div>;
};
