import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import { styled } from '@mui/system';
import LogoSvg from '@/assets/svg/logo';
import Facebook from '@/assets/svg/facebook';
import Instagram from '@/assets/svg/instagram';
import Linkedin from '@/assets/svg/linkedin';
import Mail from '@/assets/svg/mail';
import Youtube from '@/assets/svg/youtube';
import Twitter from '@/assets/svg/twitter';

const Homefooter: React.FC = () => {
  return (
    <footer style={{ backgroundColor: '#212121', width: '100%' }}>
      <StyledContainer>
        <StyledLogoDiv>
          <LogoSvg />
          <Typography variant="body1">Diginnovain</Typography>
        </StyledLogoDiv>
        <StyledSocialMediaDiv>
          <StyledLink href="#"><Facebook /></StyledLink>
          <StyledLink href="#"><Instagram /></StyledLink>
          <StyledLink href="#"><Linkedin /></StyledLink>
          <StyledLink href="#"><Mail /></StyledLink>
          <StyledLink href="#"><Youtube /></StyledLink>
          <StyledLink href="#"><Twitter /></StyledLink>
        </StyledSocialMediaDiv>
        <StyledContactDiv>
          <StyledHeading>CONTACT US</StyledHeading>
          <StyledParagraph>diginnovain@gmail.com</StyledParagraph>
        </StyledContactDiv>
        <StyledFooterColumn>
          <StyledHeading>PRIVACY & TOS</StyledHeading>
          <StyledParagraph>Advertiser Agreement</StyledParagraph>
          <StyledParagraph>Acceptable Use Policy</StyledParagraph>
          <StyledParagraph>Privacy Policy</StyledParagraph>
          <StyledParagraph>Technology Privacy</StyledParagraph>
          <StyledParagraph>Developer Agreement</StyledParagraph>
        </StyledFooterColumn>
        <StyledFooterColumn>
          <StyledHeading>NAVIGATE</StyledHeading>
          <StyledParagraph>Advertisers</StyledParagraph>
          <StyledParagraph>Developers</StyledParagraph>
          <StyledParagraph>Resources</StyledParagraph>
          <StyledParagraph>Company</StyledParagraph>
          <StyledParagraph>Connect</StyledParagraph>
        </StyledFooterColumn>
      </StyledContainer>
    </footer>
  );
};

const StyledContainer = styled(Container)(({ theme }) => ({
  backgroundColor: '#212121',
  paddingTop: '60px',
  paddingBottom: '60px',
  width: '100%',
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  color: 'white',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
}));

const StyledLogoDiv = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  [theme.breakpoints.down('md')]: {
    marginBottom: '20px',
  },
}));

const StyledSocialMediaDiv = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '10px',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: '20px',
  },
}));

const StyledContactDiv = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.down('md')]: {
    marginBottom: '20px',
  },
}));

const StyledFooterColumn = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  color: 'white',
  [theme.breakpoints.down('md')]: {
    alignItems: 'center',
    marginBottom: '20px',
  },
}));

const StyledLink = styled('a')({
  color: 'white',
  textDecoration: 'none',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor:'pointer',
  '&:hover': {
    color: '#333',
  },
});

const StyledHeading = styled(Typography)({
  fontWeight: 'bold',
  marginBottom: '10px',
});

const StyledParagraph = styled(Typography)({
  marginBottom: '5px',
  cursor:'pointer',
  '&:hover': {
    color: '#333',
  },
});

export default Homefooter;
