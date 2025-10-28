import { Box, Checkbox, Collapse, IconButton } from "@mui/material";
// import { data } from "../typesAndInitValues/content";
import { ArrowDropDown, ArrowRight } from "@mui/icons-material";
import React, { useState } from "react";

const Testing = ({ data }) => {
  console.log(data);
  const styleHead = {
    width: "150px",
    height: "60px",
    border: "none",
    backgroundColor: "yellow",
  };

  const RecursiveRow = ({ data, level = 0 }) => {
    const styleHead = {
      width: "150px",
      height: "60px",
      border: "none",
      backgroundColor: "pink",
    };
    return (
      <>
        {data?.claimTrackerList?.map((value, index: number) => {
          const [open, setOpen] = useState(false);
          const [checked, setChecked] = useState(false);
          return (
            <React.Fragment key={index}>
              <tr>
                <th style={styleHead}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-evenly",
                      alignItems: "center",
                      pl: `${level * 10}px`,
                    }}
                  >
                    <IconButton
                      onClick={() => {
                        value?.claimTrackerList?.length > 0 && setOpen(!open);
                      }}
                    >
                      {open ? <ArrowDropDown /> : <ArrowRight />}
                    </IconButton>
                    <Checkbox />
                  </Box>
                </th>
                <th style={styleHead}>{value?.claimNumber || value?.tcn}</th>
                <th style={styleHead}>
                  {value?.claimStatus ||
                    value?.status ||
                    value?.clearingHouseStatus}
                </th>
                <th style={styleHead}>
                  {value?.dateOfService || value?.statusDate}
                </th>
                <th style={styleHead}>{value?.totalAmount}</th>
              </tr>

              {value?.claimTrackerList?.length > 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: 0, border: "none" }}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                      <table style={{ width: "100%" }}>
                        <tbody>
                          <RecursiveRow data={value} level={level + 1} />
                        </tbody>
                      </table>
                    </Collapse>
                  </td>
                </tr>
              )}
            </React.Fragment>
          );
        })}
        {}
      </>
    );
  };

  return (
    <Box
      sx={{
        width: "100%",

        // height:"100"
        backgroundColor: "red",
        padding: "20px",
      }}
    >
      <table style={{ border: "none !important" }}>
        <thead>
          <tr style={{ backgroundColor: "#000" }}>
            <th style={styleHead}>check/arrow</th>
            <th style={styleHead}>one</th>
            <th style={styleHead}>two</th>
            <th style={styleHead}>three</th>
            <th style={styleHead}>four</th>
          </tr>
        </thead>
        <tbody>
          <RecursiveRow data={data} level={0} />
        </tbody>
      </table>
    </Box>
  );
};

export default Testing;
