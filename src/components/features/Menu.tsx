import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Drawer, List, ListItem, IconButton, Box, useMediaQuery } from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon } from '@mui/icons-material';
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
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '1rem' }}>
          <Logo />
          <Typography
            variant="h6"
            sx={{
              marginLeft: '0.05rem',
              fontSize: '30px',
              fontWeight: 600,
              textAlign: 'left',
              lineHeight: '80px',
              color: 'black',
            }}
          >
            Diginnovain
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        {menuItems.map((item) => (
          <Box
            key={item}
            sx={{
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
              ml: '4.5rem',
            }}
          >
            {item}
          </Box>
        ))}
        <Button
          variant="outlined"
          sx={{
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
            ml: '4.5rem',
          }}
          onClick={funOpen}
        >
          REQUEST DEMO
        </Button>
      </Toolbar>
    );
  } else if (isTablet) {
    appBarContent = (
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <Logo />
        <Typography
          variant="h6"
          sx={{
            fontSize: '30px',
            fontWeight: 600,
            textAlign: 'left',
            lineHeight: '80px',
            color: 'black',
          }}
        >
          Diginnovain
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        {menuItems.map((item) => (
          <Box
            key={item}
            sx={{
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
            }}
          >
            {item}
          </Box>
        ))}
        <Button
          variant="outlined"
          sx={{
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
          }}
          onClick={funOpen}
        >
          REQUEST DEMO
        </Button>
      </Toolbar>
    );
  } else {
    appBarContent = (
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '1rem' }}>
          <Logo />
          <Typography
            variant="h6"
            sx={{
              marginLeft: '0.05rem',
              fontSize: '30px',
              fontWeight: 600,
              textAlign: 'left',
              lineHeight: '80px',
              color: 'black',
            }}
          >
            Diginnovain
          </Typography>
        </Box>
        <IconButton color="inherit" onClick={toggleDrawer} sx={{ marginLeft: 'auto' }}>
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Toolbar>
    );
  }

  return (
    <header style={{ position: 'sticky', top: 0, left: 0, zIndex: 1000 }}>
      <Box
        sx={{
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
          '@media (max-width: 1200px)': {
            width: '100%',
            height: 'auto',
          },
        }}
      >
        {appBarContent}
      </Box>
      {!isLargeScreen && !isTablet && (
        <Drawer anchor="right" open={isOpen} onClose={toggleDrawer}>
          <Box
            sx={{
              width: 'auto',
              padding: 2,
              backgroundColor: 'white',
              color: 'black',
              fontFamily: "'Ubuntu', Arial, sans-serif",
              border: 'none',
              boxSizing: 'border-box',
            }}
            onClick={toggleDrawer}
            onKeyDown={toggleDrawer}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px',
                fontFamily: "'Ubuntu', Arial, sans-serif",
                border: 'none',
                boxSizing: 'border-box',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '1rem' }}>
                <Logo />
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: '20px',
                    fontWeight: 600,
                    color: 'black',
                    fontFamily: "'Ubuntu', Arial, sans-serif",
                    boxSizing: 'border-box',
                  }}
                >
                  Diginnovain
                </Typography>
              </Box>
              <IconButton color="inherit" onClick={toggleDrawer}>
                <CloseIcon />
              </IconButton>
            </Box>
            <List>
              {menuItems.map((item) => (
                <ListItem key={item}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "'Ubuntu', Arial, sans-serif",
                      fontSize: '16px',
                      marginLeft: '1rem',
                      color: 'black',
                      boxSizing: 'border-box',
                      cursor: 'pointer',
                    }}
                  >
                    {item}
                  </Typography>
                </ListItem>
              ))}
              <ListItem>
                <Button
                  variant="outlined"
                  sx={{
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
                  }}
                  onClick={funOpen}
                >
                  REQUEST DEMO
                </Button>
              </ListItem>
            </List>
          </Box>
        </Drawer>
      )}
    </header>
  );
};

export default Menu;
