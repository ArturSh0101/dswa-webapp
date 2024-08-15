import React from 'react';
import { Box, Container, Grid, Typography, Link, styled } from '@mui/material';
import Facebook from '../../assets/svg/facebook';
import Instagram from '../../assets/svg/instagram';
import Youtube from '../../assets/svg/youtube';
import Twitter from '../../assets/svg/twitter';
import Linkedin from '../../assets/svg/linkedin';
import LogoSvg from '../../assets/svg/logo';

const HomeFooter = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#212121',
        color: '#fff',
        padding: '2rem 0',
        fontFamily: 'Ubuntu, Arial',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogoSvg sx={{ display: 'inline-block', height: '40px' }} />
              <Typography variant="h6" sx={{ fontSize: '1.125rem' }}>
                Diginnovain
              </Typography>
            </Box>
            <Box sx={{ color: '#aaa', fontSize: '0.875rem', marginTop: '1rem' }}>
              2023 © Diginnovain Inc.
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <FooterTitle variant="subtitle1">
              Products
            </FooterTitle>
            <FooterLink href="#">
              IELTS Speaking Simulator
            </FooterLink>
            <FooterLink href="#">
              IELTS Writing Simulator
            </FooterLink>
            <FooterLink href="#">
              Mock Job Interview
            </FooterLink>
            <FooterLink href="#">
              English Level Test for Individuals
            </FooterLink>
            <FooterLink href="#">
              Vocabulary Booster
            </FooterLink>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <FooterTitle variant="subtitle1">
              For Business
            </FooterTitle>
            <FooterLink href="#">
              Assessment Test
            </FooterLink>
            <FooterLink href="#">
              Learning Tool for Employees
            </FooterLink>
            <FooterTitle variant="subtitle1" sx={{ marginTop: '1rem' }}>
              For Schools
            </FooterTitle>
            <FooterLink href="#">
              Teaching Assistant for Schools
            </FooterLink>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <FooterTitle variant="subtitle1">
              Company
            </FooterTitle>
            <FooterLink href="#">
              About Us
            </FooterLink>
            <FooterLink href="#">
              Blog
            </FooterLink>
            <FooterLink href="#">
              Careers
            </FooterLink>
            <FooterTitle variant="subtitle1" sx={{ marginTop: '1rem' }}>
              Platform
            </FooterTitle>
            <FooterLink href="#">
              Affiliate Program
            </FooterLink>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <FooterTitle variant="subtitle1">
              Resources
            </FooterTitle>
            <FooterLink href="#">
              Contact Us
            </FooterLink>
            <FooterLink href="#">
              Privacy Policy
            </FooterLink>
            <FooterLink href="#">
              Terms and Conditions
            </FooterLink>
            <FooterTitle variant="subtitle1" sx={{ marginTop: '1rem' }}>
              Follow Us
            </FooterTitle>
            <Box>
              <FooterLink href="#">
                <StyledBox>
                  <Instagram /> Instagram
                </StyledBox>
              </FooterLink>
              <FooterLink href="#">
                <StyledBox>
                  <Youtube /> YouTube
                </StyledBox>
              </FooterLink>
              <FooterLink href="#">
                <StyledBox>
                  <Twitter /> Twitter
                </StyledBox>
              </FooterLink>
              <FooterLink href="#">
                <StyledBox>
                  <Facebook /> Facebook
                </StyledBox>
              </FooterLink>
              <FooterLink href="#">
                <StyledBox>
                  <Linkedin /> LinkedIn
                </StyledBox>
              </FooterLink>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

const FooterTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  fontSize: '1rem',
  marginBottom: theme.spacing(2),
}));

const FooterLink = styled(Link)(({ theme }) => ({
  fontSize: '0.875rem',
  display: 'block',
  marginBottom: theme.spacing(1),
  textDecoration: 'none',
  color: 'inherit',
  '&:hover': {
    color:'#212121'
  },
}));

const StyledBox = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'flex-start',
}));

export default HomeFooter;
