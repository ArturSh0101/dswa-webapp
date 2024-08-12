import React from 'react';
import { Box, Container, Grid, Typography, Link } from '@mui/material';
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
            <Typography variant="caption" sx={{ color: '#aaa', marginTop: '3rem', fontSize: '0.875rem' }}>
              2023 © Diginnovain Inc.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
              Products
            </Typography>
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              IELTS Speaking Simulator
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              IELTS Writing Simulator
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Mock Job Interview
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              English Level Test for Individuals
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Vocabulary Booster
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
              For Business
            </Typography>
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Assessment Test
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Learning Tool for Employees
            </Link>
            <br />
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', marginTop: '1rem', fontSize: '1rem' }}>
              For Schools
            </Typography>
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Teaching Assistant for Schools
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
              Company
            </Typography>
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              About Us
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Blog
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Careers
            </Link>
            <br />
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', marginTop: '1rem', fontSize: '1rem' }}>
              Platform
            </Typography>
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Affiliate Program
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
              Resources
            </Typography>
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Contact Us
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Privacy Policy
            </Link>
            <br />
            <Link href="#" underline="none" color="inherit" sx={{ fontSize: '0.875rem' }}>
              Terms and Conditions
            </Link>
            <br />
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', marginTop: '1rem', fontSize: '1rem' }}>
              Follow Us
            </Typography>
            <Box>
              <Link href="#" underline="none" color="inherit" sx={{ marginRight: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                <Instagram /> Instagram
              </Link>
              <Link href="#" underline="none" color="inherit" sx={{ marginRight: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                <Youtube /> YouTube
              </Link>
              <Link href="#" underline="none" color="inherit" sx={{ marginRight: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                <Twitter /> Twitter
              </Link>
              <Link href="#" underline="none" color="inherit" sx={{ marginRight: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                <Facebook /> Facebook
              </Link>
              <Link href="#" underline="none" color="inherit" sx={{ marginRight: '0.5rem', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                <Linkedin /> LinkedIn
              </Link>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HomeFooter;
