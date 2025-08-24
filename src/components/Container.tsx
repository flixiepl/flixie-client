import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const Container = ({ children }: Props) => {
  return (
    <div className="max-w-[1500px] w-full mx-auto px-[50px] relative">
      {children}
    </div>
  );
};
