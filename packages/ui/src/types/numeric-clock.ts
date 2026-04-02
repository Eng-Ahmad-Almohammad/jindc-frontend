export type NumericClockProps = {
  total: number;
  minDigits?: number;
  /** When true, counts up from 0 to `total` over `animationDurationMs`. */
  animateCount?: boolean;
  /** Duration of the count-up animation in milliseconds. Defaults to 2000. */
  animationDurationMs?: number;
  className?: string;
  classNames?: {
    base?: string;
    digit?: string;
    comma?: string;
    innerWrapper?: string;
  };
};
