import React, { ReactNode } from 'react';
import { Container, Box, Typography } from '@mui/material';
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
      <Container
        sx={{
          backgroundColor: '#212121',
          paddingTop: '3.75rem', 
          paddingBottom: '3.75rem', 
          width: '100%',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          color: 'white',
          textAlign: { md: 'center' }, 
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.625rem', 
            mb: { md: '1.25rem' }, 
          }}
        >
          <LogoSvg />
          <Typography variant="body1">Diginnovain</Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'row', md: 'column' },
            alignItems: 'center',
            gap: '0.625rem', // 10px
            mb: { md: '1.25rem' }, // 20px on medium screens and below
            justifyContent: { xs: 'center' },
            flexWrap: { xs: 'wrap' },
          }}
        >
          <LinkComponent href="#"><Facebook /></LinkComponent>
          <LinkComponent href="#"><Instagram /></LinkComponent>
          <LinkComponent href="#"><Linkedin /></LinkComponent>
          <LinkComponent href="#"><Mail /></LinkComponent>
          <LinkComponent href="#"><Youtube /></LinkComponent>
          <LinkComponent href="#"><Twitter /></LinkComponent>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            mb: { md: '1.25rem' }, // 20px on medium screens and below
          }}
        >
          <Typography sx={{ fontWeight: 'bold', mb: '0.625rem' }}>CONTACT US</Typography> 
          <LinkComponent href="mailto:diginnovain@gmail.com">diginnovain@gmail.com</LinkComponent>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            mb: { md: '1.25rem' }, 
          }}
        >
          <Typography sx={{ fontWeight: 'bold', mb: '0.625rem' }}>PRIVACY & TOS</Typography> 
          <LinkComponent href="#">Advertiser Agreement</LinkComponent>
          <LinkComponent href="#">Acceptable Use Policy</LinkComponent>
          <LinkComponent href="#">Privacy Policy</LinkComponent>
          <LinkComponent href="#">Technology Privacy</LinkComponent>
          <LinkComponent href="#">Developer Agreement</LinkComponent>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            mb: { md: '1.25rem' }, 
          }}
        >
          <Typography sx={{ fontWeight: 'bold', mb: '0.625rem' }}>NAVIGATE</Typography> 
          <LinkComponent href="#">Advertisers</LinkComponent>
          <LinkComponent href="#">Developers</LinkComponent>
          <LinkComponent href="#">Resources</LinkComponent>
          <LinkComponent href="#">Company</LinkComponent>
          <LinkComponent href="#">Connect</LinkComponent>
        </Box>
      </Container>
    </footer>
  );
};

const LinkComponent: React.FC<{ href: string; children: ReactNode }> = ({ href, children }) => (
  <Typography
    component="a"
    href={href}
    sx={{
      color: 'white',
      textDecoration: 'none',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      cursor: 'pointer',
      '&:hover': {
        color: '#333',
      },
      mb: '0.3125rem',
    }}
  >
    {children}
  </Typography>
);

export default Homefooter;
