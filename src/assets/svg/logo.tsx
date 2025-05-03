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
    <Box component="span" sx={sx} props={props}>
      <Link href="/">
        <img src='/images/logo-diginnovain.svg' width={200} alt="Logo Diginnovain" />
      </Link>
    </Box>
  );
};

export default LogoSvg;
