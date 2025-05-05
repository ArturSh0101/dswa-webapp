"use client"

import React from 'react';
import {
    Box,
    Container,
    Grid,
    Typography,
    Link,
    styled,
    ListItem,
    ListItemIcon,
    ListItemText,
    List, Divider
} from '@mui/material';
import Youtube from '../../assets/svg/youtube';
import Linkedin from '../../assets/svg/linkedin';
import LogoSvg from '../../assets/svg/logo';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';

const Footer = () => {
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
                        <Box sx={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                            <LogoSvg sx={{display: 'inline-block', height: '40px'}}/>
                        </Box>

                        <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ color: 'white', mb: 1}}>
                                Diginnovain is a brand owned by Diginnovain LLC, registered in USA.
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <LocationOnIcon sx={{ color: 'white', mr: 1 }} />
                                <Typography variant="body2" sx={{ color: 'white' }}>
                                    8 The Green STE A, Dover, Delaware, 19901, United States
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <EmailIcon sx={{ color: 'white', mr: 1 }} />
                                <Typography variant="body2" sx={{ color: 'white' }}>
                                    hello@diginnovainllc.com
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <FooterTitle variant="subtitle1">
                            Products
                        </FooterTitle>
                        <FooterLink href="/product">
                            Product
                        </FooterLink>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <FooterTitle variant="subtitle1">
                            Company
                        </FooterTitle>
                        <FooterLink href="/">
                           Home
                        </FooterLink>
                        <FooterLink href="/about">
                            About Us
                        </FooterLink>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <FooterTitle variant="subtitle1">
                            Legal
                        </FooterTitle>
                        <FooterLink href="/privacy-policy">
                            Privacy Policy
                        </FooterLink>
                        <FooterLink href="/terms">
                            Terms of service
                        </FooterLink>
                        <FooterTitle variant="subtitle1">
                            Follow Us
                        </FooterTitle>
                        <Box
                            sx={{
                                display: 'flex',
                                gap: 2,
                            }}
                        >
                            <FooterLink
                                href="https://www.youtube.com/@Diginnovain"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <StyledBox>
                                    <Youtube />
                                </StyledBox>
                            </FooterLink>
                            <FooterLink
                                href="https://www.linkedin.com/company/diginnoavin"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <StyledBox>
                                    <Linkedin />
                                </StyledBox>
                            </FooterLink>
                        </Box>
                    </Grid>
                    <Divider sx={{ width: '100%', backgroundColor: '#000', mt: 6}}/>
                    <Grid
                        container
                        alignItems="center"
                        justifyContent="center"
                        sx={{
                            mt: 2,
                            flexWrap: { xs: 'wrap', sm: 'nowrap' },
                        }}
                    >
                        <Grid item>
                            <Box
                                sx={{
                                    color: '#aaa',
                                    fontSize: '0.875rem',
                                    textAlign: { xs: 'center', sm: 'left' },
                                }}
                            >
                                © 2025 Diginnovain LLC
                            </Box>
                        </Grid>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

const FooterTitle = styled(Typography)(({theme}) => ({
    fontWeight: 'bold',
    fontSize: '1rem',
    marginBottom: theme.spacing(2),
}));

const FooterLink = styled(Link)(({theme}) => ({
    fontSize: '0.875rem',
    display: 'block',
    marginBottom: theme.spacing(1),
    textDecoration: 'none',
    color: 'inherit',
}));

const StyledBox = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'flex-start',
    gap: '10px'
}));

export default Footer;
