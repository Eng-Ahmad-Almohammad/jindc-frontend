import { ReactNode } from "react";

export type CarouselProps = {
  children: ReactNode;
  autoPlay?: boolean;
  interval?: number;
  loop?: boolean;
  rtl?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  visibleSlides?: number;
  step?: number;
};

export type CarouselSlideProps = {
  id: string;
  children: ReactNode;
  className?: string;
};
