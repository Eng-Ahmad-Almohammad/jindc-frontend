import { Dispatch, ReactNode, SetStateAction } from "react";

export type CarouselProps = CarouselContextValue & {
  children: ReactNode;
  autoPlay?: boolean;
  interval?: number;
  loop?: boolean;
  rtl?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  classNames?: {
    base?: string;
    outerWrapper?: string;
    innerWrapper?: string;
    motionWrapper?: string;
    arrows?: string;
  };
  visibleSlides?: number;
  step?: number;
  /** Called when the active slide index changes (navigation, swipe, keyboard). */
  onIndexChange?: (index: number) => void;
};

export type CarouselSlideProps = {
  id: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
};

export type CarouselContextValue = {
  selectedKey?: string | null;
  setSelectedKey?: Dispatch<SetStateAction<string | null>>;
};

export type BaseArrowProps = {
  className?: string;
  dir: "left" | "right";
  onClick: () => void;
  disabled?: boolean;
};

export type ArrowProps = {
  className?: string;
  onClick: () => void;
  disabled?: boolean;
};
