import { Typography } from "@mui/material";
import type { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant: "h1" | "h2" | "h3" | "h4" | "h5" | "body1" | "body2";
};

const CustomText: FC<Props> = ({ children, variant }) => {
  return <Typography color="primary" variant={variant}>{children}</Typography>;
};

export default CustomText;
