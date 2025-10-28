import { Box, FormLabel, IconButton, TextField } from "@mui/material";
import { useState, type FC } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

type Props = {
  name: string;
  label: string;
  formik: any;
  type: "text" | "password" | "email";
  placeholder: string;
  required: boolean;
};

const CustomInputField: FC<Props> = ({
  name,
  label,
  formik,
  type,
  placeholder,
  required,
}) => {
  const [hide, setHide] = useState(false);
  // console.log(formik?.errors);
  // console.log(formik?.touched);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        width: "100%",
      }}
    >
      <FormLabel htmlFor={name}>{label}</FormLabel>
      <TextField
        sx={{
          width: "100%",
        }}
        variant="outlined"
        size="small"
        required={required}
        name={name}
        autoCapitalize="true"
        autoComplete="off"
        onBlur={formik?.handleBlur}
        onChange={formik.handleChange}
        placeholder={placeholder}
        type={hide ? "text" : type}
        error={formik?.touched[name] && formik?.errors[name]}
        // helperText={formik?.touched[name] && formik?.errors[name]}
        slotProps={{
          input: {
            endAdornment: (
              <>
                {type === "password" && (
                  <IconButton onClick={() => setHide(!hide)}>
                    {hide ? <VisibilityIcon /> : <VisibilityOffIcon />}
                  </IconButton>
                )}
              </>
            ),
          },
        }}
      />
    </Box>
  );
};

export default CustomInputField;
