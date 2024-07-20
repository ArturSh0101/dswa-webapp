import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Drawer, List, ListItem, IconButton, Box, useMediaQuery } from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
import { styled } from '@mui/system';
import { grey } from '@mui/material/colors';
import Logo from '@/assets/svg/logo';

const Menu = () => {
  const isDesktop = useMediaQuery('(min-width:900px)');
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = ['Home', 'About us', 'Product', 'Advantages'];

  return (
    <header>
      {isDesktop ? (
        <StyledAppBar position="static">
          <StyledToolbar>
            <Logo />
            <StyledTypography variant="h6">
              Diginnovain
            </StyledTypography>
            <Box sx={{ flexGrow: 1 }} />
            {menuItems.map((item) => (
              <MenuItem key={item}>{item}</MenuItem>
            ))}
            <StyledButton variant="outlined">Request Demo</StyledButton>
          </StyledToolbar>
        </StyledAppBar>
      ) : (
        <StyledAppBar position="sticky">
          <StyledToolbar>
            <Logo />
            <StyledTypography variant="h6">
              Diginnovain
            </StyledTypography>
            <IconButton color="inherit" onClick={toggleDrawer} sx={{ marginLeft: 'auto' }}>
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </StyledToolbar>
          <Drawer anchor="top" open={isOpen} onClose={toggleDrawer}>
            <StyledDrawerBox
              role="presentation"
              onClick={toggleDrawer}
              onKeyDown={toggleDrawer}
            >
              <StyledDrawerHeader>
                <Logo />
                <StyledDrawerTypography variant="h6">
                  Diginnovain
                </StyledDrawerTypography>
                <IconButton color="inherit" onClick={toggleDrawer}>
                  <CloseIcon />
                </IconButton>
              </StyledDrawerHeader>
              <List>
                {menuItems.map((item) => (
                  <ListItem key={item}>
                    <StyledMenuItem variant="body1">{item}</StyledMenuItem>
                  </ListItem>
                ))}
                <ListItem>
                  <StyledButton variant="contained">Request Demo</StyledButton>
                </ListItem>
              </List>
            </StyledDrawerBox>
          </Drawer>
        </StyledAppBar>
      )}
    </header>
  );
};

const StyledAppBar = styled(AppBar)({
  backgroundColor: 'white',
  color: 'black',
  height: '80px',
  margin: '0 auto',
  boxShadow: 'none',
  fontFamily: 'sans-serif',
  width: '80%',
  boxSizing: 'border-box', 
});

const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  boxSizing: 'border-box',
});

const StyledTypography = styled(Typography)({
  flexGrow: 1,
  marginLeft: '5px',
  width: '20px',
  fontSize: '30px',
  fontWeight: 600,
  textAlign: 'center',
  lineHeight: '80px',
  color: 'black',
  fontFamily: 'sans-serif',
  boxSizing: 'border-box', 
});

const StyledButton = styled(Button)({
  marginLeft: '6%',
  marginTop: '10px',
  borderRadius: '18px',
  padding: '10px 15px',
  backgroundColor: 'white',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontSize: '12px',
  fontWeight: 800,
  color: grey[900],
  borderColor: grey[900],
  borderWidth: '2px',
  boxSizing: 'border-box', 
  transition: 'background-color 0.3s, color 0.3s, border-color 0.3s',
  '&:hover': {
    backgroundColor: 'black',
    color: 'white',
    borderColor: 'black',
  },
});

const StyledDrawerBox = styled(Box)({
  width: 'auto',
  padding: 2,
  backgroundColor: 'white',
  color: 'black',
  fontFamily: 'sans-serif',
  border: 'none',
  boxSizing: 'border-box',
});

const StyledDrawerHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px',
  fontFamily: 'sans-serif',
  border: 'none',
  boxSizing: 'border-box', 
});

const StyledDrawerTypography = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: 'black',
  fontFamily: 'sans-serif',
  boxSizing: 'border-box', 
});

const StyledMenuItem = styled(Typography)({
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontSize: '16px',
  marginTop: '10px',
  color: 'black',
  boxSizing: 'border-box',
});

const MenuItem = styled(Box)({
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontSize: '16px',
  fontWeight: 600,
  marginTop: '10px',
  color: 'black',
  marginLeft: '6%',
  cursor: 'pointer',
  boxSizing: 'border-box',
  transition: 'none',
  '&:hover': {
    backgroundColor: 'white',
    color: 'black',
  },
});

export default Menu;
