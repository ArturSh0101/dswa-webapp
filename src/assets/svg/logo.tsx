import React from 'react';
import { SxProps } from '@mui/system'; 
import { Box } from '@mui/material';
import Link from "next/link";

interface LogoSvgProps extends React.SVGProps<SVGSVGElement> {
  sx?: SxProps; 
}

// Functional component definition
const LogoSvg: React.FC<LogoSvgProps> = ({ sx, ...props }) => {
  return (
    <Box component="span" sx={sx}>
      <Link href="/">
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="51"
            height="46"
            viewBox="0 0 51 46"
            fill="none"
            {...props}
        >
          <path
              d="M5.72412 0.199219H31C42.0457 0.199219 51 9.15352 51 20.1992V25.4751C51 36.5208 42.0457 45.4751 31 45.4751H5.72412V0.199219Z"
              fill="url(#paint0_linear_127_16)"
              fillOpacity="0.96"
          />
          <path
              d="M5.5399 9.70912L5.53759 0.198914L46.7188 39.1552L45.8132 40.0609L44.0022 41.8718L42.191 43.23L39.9269 44.1351L5.5399 9.70912Z"
              fill="white"
          />
          <defs>
            <linearGradient
                id="paint0_linear_127_16"
                x1="5.49774"
                y1="0.199218"
                x2="62.0926"
                y2="73.9989"
                gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#719BFF" />
              <stop offset="0.890625" stopColor="#719BFF" />
            </linearGradient>
          </defs>
        </svg>
      </Link>
    </Box>
  );
};

export default LogoSvg;
