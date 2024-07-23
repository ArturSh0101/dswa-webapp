import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { styled } from '@mui/system';

const Homeinfo = () => {
  return (
    <StyledContainer>
      <StyledParentBox>
        <StyledBox>
          <StyledH1Typography variant="h1">
            Diginnovain
          </StyledH1Typography>
          <StyledH5Typography variant="h5">
          Automate the Extraction, Scraping, and Structuring of Web Data.
          </StyledH5Typography>
          <StyledPTypography variant="body1" paragraph>
            Streamline your workflow by implementing automated systems to effortlessly gather, scrape, and organize data from various websites. With this approach, you can enhance efficiency and accuracy in collecting and structuring valuable information sourced from the web.
          </StyledPTypography>
          <StyledButton variant="outlined">
            Start Now
          </StyledButton>
        </StyledBox>
      </StyledParentBox>
    </StyledContainer>
  );
};

const StyledContainer = styled(Container)(({ theme }) => ({
  marginTop: '3.125rem',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
  },
}));

const StyledParentBox = styled(Box)(({ theme }) => ({
  backgroundPosition: 'center',
  width: '100%',
  height:'610px',
  display: 'flex',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
  },
}));

const StyledBox = styled(Box)(({ theme }) => ({
  width: '40%',
  marginLeft: '10%',
  marginTop: '5vw',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: 'black',
  color: '#fff',
  borderRadius: '1.875rem',
  width: '10.3125rem',
  height: '3.4375rem',
  marginTop: '1.875rem',
  fontSize: '16px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontWeight: 600,
  border: '0.1875rem solid black',
  textTransform: 'none',
  [theme.breakpoints.between('md', 'lg')]: {
    margin: '0 auto',
  },
  [theme.breakpoints.down('md')]: {
    margin: '0 auto',
  },
  '&:hover': {
    backgroundColor: '#fff',
    color: 'black',
    border: '0.1875rem solid black',
  },
}));

const StyledH1Typography = styled(Typography)(({ theme }) => ({
  fontSize: '48px',
  fontWeight: 700,
  lineHeight:'58px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledH5Typography = styled(Typography)(({ theme }) => ({
  fontSize: '30px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledPTypography = styled(Typography)(({ theme }) => ({
  fontFamily: 'Ubuntu, Arial, sans-serif',
  marginTop: '1.25rem',
  fontSize:"15px",
  width: '100%',
  color:'#222222b7',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

export default Homeinfo;
