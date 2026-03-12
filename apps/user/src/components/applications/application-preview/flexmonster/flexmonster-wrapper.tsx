"use client";

import Flexmonster from "flexmonster";
import * as React from "react";
import * as FlexmonsterReact from "react-flexmonster";

type FlexmonsterWrapperProps = Flexmonster.Params & {
  ref?: React.Ref<FlexmonsterReact.Pivot>;
};

const FlexmonsterWrapper: React.FC<FlexmonsterWrapperProps> = ({
  ref,
  ...fmConfigs
}) => {
  return <FlexmonsterReact.Pivot {...fmConfigs} ref={ref} />;
};

export default FlexmonsterWrapper;
