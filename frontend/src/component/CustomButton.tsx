import { Button } from "@mui/material";
import type { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
  type: "submit" | "button";
  handleClick?: () => void | any;
};

const CustomButton: FC<Props> = ({ children, type,handleClick }) => {
  return (
    <Button
      onClick={handleClick}
      variant="contained"
      color="primary"
      type={type}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
