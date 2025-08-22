import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const SectionContainer = ({ children }: Props) => {
  return <div className="pt-[50px] pb-[70px]">{children}</div>;
};
