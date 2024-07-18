import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Logo from '../../assets/svg/logo';

declare module '@mui/material/styles/createPalette' {
  interface Palette {
    customColor: Palette['primary'];
  }
  interface PaletteOptions {
    customColor?: PaletteOptions['primary'];
  }
}

interface Props {
  window?: () => Window;
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#5f66ff',
    },
    customColor: {
      main: '#d7dfef',
    },
  },
});

const drawerWidth = 240;
const navItems = ['Home', 'About us', 'Product', 'Advantages'];

export default function Menu(props: Props) {
  const { window } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [bgColor, setBgColor] = React.useState('#eaeaea');
  const [appBarColor, setAppBarColor] = React.useState('transparent');
  const [textColor, setTextColor] = React.useState('#fff');
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const handleScroll = () => {
    const scrollTop = window ? window().scrollY : 0;
    const newBgColor = scrollTop > 100 ? '#d7dfef' : '#eaeaea';
    const newAppBarColor = scrollTop > 100 ? '#fff' : 'transparent';
    const newTextColor = scrollTop > 100 ? '#000' : '#fff';
    setBgColor(newBgColor);
    setAppBarColor(newAppBarColor);
    setTextColor(newTextColor);
  };

  React.useEffect(() => {
    const currentWindow = window ? window() : undefined;
    if (currentWindow) {
      currentWindow.addEventListener('scroll', handleScroll);
      return () => {
        currentWindow.removeEventListener('scroll', handleScroll);
      };
    }
  }, [window]);

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        MUI
      </Typography>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar component="nav" sx={{ backgroundColor: appBarColor, transition: 'background-color 0.3s ease' }}>
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: 'none' }, color: textColor }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ flexGrow: 1, display: { xs: 'none', sm: 'flex' }, alignItems: 'center' }}>
              <Logo  />
              <Typography variant="h6" sx={{ ml: 1, color: textColor }}>
                Diginnovain
              </Typography>
            </Box>
            <Box sx={{ flexGrow: 1, display: { xs: 'flex', sm: 'none' }, alignItems: 'center' }}>
              <Logo  />
              <Typography variant="h6" sx={{ ml: 1, color: textColor }}>
                Diginnovain
              </Typography>
            </Box>
            <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
              {navItems.map((item) => (
                <Button key={item} sx={{ color: textColor, mr: 1 }}>
                  {item}
                </Button>
              ))}
              <Stack direction="row" spacing={2} sx={{ display: 'inline-flex', ml: 2 }}>
                <Button variant="outlined" sx={{ color: textColor, borderColor: textColor }}>Request Demo</Button>
              </Stack>
            </Box>
          </Toolbar>
        </AppBar>
        <Box component="nav">
          <Drawer
            container={container}
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, 
            }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
          >
            {drawer}
          </Drawer>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
