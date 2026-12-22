import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className="mb-8 text-center text-2xl font-medium capitalize tracking-tight sm:text-3xl">
      {children}
    </h2>
  );
}