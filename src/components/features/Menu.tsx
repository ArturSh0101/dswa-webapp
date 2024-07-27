import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Drawer, List, ListItem, IconButton, Box, useMediaQuery } from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
import { styled } from '@mui/system';
import { grey } from '@mui/material/colors';
import Logo from '@/assets/svg/logo';

interface MenuProps {
  funOpen: () => void;
}

const Menu: React.FC<MenuProps> = ({ funOpen }) => {
  const isLargeScreen = useMediaQuery('(min-width:1200px)');
  const isTablet = useMediaQuery('(min-width:900px) and (max-width:1199px)');
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => setIsOpen(!isOpen);

  const menuItems = ['Home', 'About us', 'Product', 'Advantages'];

  let appBarContent;

  if (isLargeScreen) {
    appBarContent = (
      <StyledToolbar>
        <StyledTool>
          <Logo />
          <StyledTypography variant="h6">Diginnovain</StyledTypography>
        </StyledTool>
        <Box sx={{ flexGrow: 1 }} />
        {menuItems.map((item) => (
          <MenuItem key={item}>{item}</MenuItem>
        ))}
        <StyledButton variant="outlined" sx={{ marginLeft: '4.5rem' }} onClick={funOpen}>
          REQUEST DEMO
        </StyledButton>
      </StyledToolbar>
    );
  } else if (isTablet) {
    appBarContent = (
      <StyledToolbar>
        <Logo />
        <StyledTypography variant="h6">Diginnovain</StyledTypography>
        <Box sx={{ flexGrow: 1 }} />
        {menuItems.map((item) => (
          <MenuItem key={item}>{item}</MenuItem>
        ))}
        <StyledButton variant="outlined" onClick={funOpen}>REQUEST DEMO</StyledButton>
      </StyledToolbar>
    );
  } else {
    appBarContent = (
      <StyledToolbar>
        <StyledTool>
          <Logo />
          <StyledTypography variant="h6">Diginnovain</StyledTypography>
        </StyledTool>
        <IconButton color="inherit" onClick={toggleDrawer} sx={{ marginLeft: 'auto' }}>
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </StyledToolbar>
    );
  }

  return (
    <header style={{ position: 'sticky', top: 0, left: 0, zIndex: 1000 }}>
      <StyledAppBar position="sticky">
        {appBarContent}
      </StyledAppBar>
      {!isLargeScreen && !isTablet && (
        <Drawer anchor="right" open={isOpen} onClose={toggleDrawer}>
          <StyledDrawerBox onClick={toggleDrawer} onKeyDown={toggleDrawer}>
            <StyledDrawerHeader>
              <StyledTool>
                <Logo />
                <StyledDrawerTypography variant="h6">Diginnovain</StyledDrawerTypography>
              </StyledTool>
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
                <StyledButton variant="outlined" onClick={funOpen}>REQUEST DEMO</StyledButton>
              </ListItem>
            </List>
          </StyledDrawerBox>
        </Drawer>
      )}
    </header>
  );
};

const StyledAppBar = styled(Box)(({ theme }) => ({
  backgroundColor: 'transparent',
  backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 100%)',
  color: 'black',
  height: '80px',
  margin: '0 auto',
  boxShadow: 'none',
  fontFamily: "'Ubuntu', Arial, sans-serif",
  width: '80%',
  boxSizing: 'border-box',
  position: 'sticky',
  top: 0,
  zIndex: 1100,
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: 'auto',
  },
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  boxSizing: 'border-box',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'row',
    alignItems: 'center',
  },
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
  marginLeft: '0.05rem',
  fontSize: '30px',
  fontWeight: 600,
  textAlign: 'left',
  lineHeight: '80px',
  color: 'black',
  fontFamily: "'Ubuntu', Arial, sans-serif",
  boxSizing: 'border-box',
  [theme.breakpoints.down('md')]: {
    fontSize: '24px',
    lineHeight: '40px',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: '25px',
  padding: '10px 20px',
  backgroundColor: 'white',
  fontFamily: "'Ubuntu', Arial, sans-serif",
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
    borderWidth: '2px',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    margin: '10px 0',
  },
}));

const StyledDrawerBox = styled(Box)({
  width: 'auto',
  padding: 2,
  backgroundColor: 'white',
  color: 'black',
  fontFamily: "'Ubuntu', Arial, sans-serif",
  border: 'none',
  boxSizing: 'border-box',
});

const StyledDrawerHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px',
  fontFamily: "'Ubuntu', Arial, sans-serif",
  border: 'none',
  boxSizing: 'border-box',
});

const StyledDrawerTypography = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: 'black',
  fontFamily: "'Ubuntu', Arial, sans-serif",
  boxSizing: 'border-box',
});

const StyledMenuItem = styled(Typography)({
  fontFamily: "'Ubuntu', Arial, sans-serif",
  fontSize: '16px',
  marginLeft: '1rem',
  color: 'black',
  boxSizing: 'border-box',
  cursor: 'pointer',
});

const MenuItem = styled(Box)(({ theme }) => ({
  fontFamily: "'Ubuntu', Arial, sans-serif",
  fontSize: '16px',
  fontWeight: 600,
  marginLeft: '1rem',
  color: 'black',
  cursor: 'pointer',
  boxSizing: 'border-box',
  '&:hover': {
    backgroundColor: 'white',
    color: 'black',
  },
  [theme.breakpoints.up('lg')]: {
    marginLeft: '4.5rem',
  },
  [theme.breakpoints.down('md')]: {
    marginLeft: '3rem',
    width: '100%',
    textAlign: 'left',
    padding: '10px 0',
  },
}));

const StyledTool = styled(Box)({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  gap: '1rem',
});

export default Menu;
