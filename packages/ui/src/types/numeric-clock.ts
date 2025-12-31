export type NumericClockProps = {
  total: number;
  minDigits?: number;
  className?: string;
  classNames?: {
    base?: string;
    digit?: string;
    comma?: string;
    innerWrapper?: string;
  };
};
