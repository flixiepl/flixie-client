import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const Container = ({ children }: Props) => {
  return (
    <div className="w-[1500px] mx-auto px-[50px] relative">{children}</div>
  );
};
