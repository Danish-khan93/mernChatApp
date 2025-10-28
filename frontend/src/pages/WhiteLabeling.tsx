import { Box } from "@mui/material";
import { CustomText } from "../component";

const WhiteLabeling = () => {
  return (
    <Box>
      <CustomText variant="h3">White Labeling</CustomText>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-evenly",
        }}
      >
        <Box>
          <CustomText variant="h4">Default Colour</CustomText>
        </Box>
        <Box>
          <CustomText variant="h4">Choose Colour</CustomText>
        </Box>
      </Box>
    </Box>
  );
};

export default WhiteLabeling;
