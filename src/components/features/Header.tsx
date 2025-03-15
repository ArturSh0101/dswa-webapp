"use client";

import React, {useEffect, useRef, useState} from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Drawer,
    List,
    ListItem,
    IconButton,
    Box,
    useMediaQuery
} from '@mui/material';
import {Menu as MenuIcon, Close as CloseIcon} from '@mui/icons-material';
import {grey} from '@mui/material/colors';
import Logo from '@/assets/svg/logo';
import Link from 'next/link';
import {Openchat} from "@/components/features/Openchat";
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider/LocalizationProvider";
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs/AdapterDayjs";
import {DateCalendar} from "@mui/x-date-pickers/DateCalendar/DateCalendar";
import RenderTimeOptions from "@/components/features/RenderTimeOptions";
import RequestDemoForm from "@/components/features/RequestDemoForm";

const Header: React.FC = () => {

    const isLargeScreen = useMediaQuery('(min-width:1200px)');
    const isTablet = useMediaQuery('(min-width:900px) and (max-width:1199px)');
    const [isOpen, setIsOpen] = useState(false);

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [hours, setHours] = useState<string[]>([]);

    const [view, setView] = useState<number>(0);

    const modalRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                setView(0);
            }
        };

        if (view !== 0) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [view]);


    const handleRequestDemo = () => {
        setView(2);
    };

    const toggleDrawer = () => setIsOpen(!isOpen);

    const menuItems = [
        {label: 'Home', path: '/'},
        {label: 'About us', path: '/about'},
        {label: 'Product', path: '/product'},
    ];

    let appBarContent;

    const handleDateClick = (date: Date) => {
        setSelectedDate(date);
        const availableHours = [
            '1:00 AM', '2:00 AM', '3:00 AM', '4:00 AM', '5:00 AM', '6:00 AM', '7:00 AM',
            '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
            '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
            '10:00 PM', '11:00 PM', '12:00 AM'
        ];
        setHours(availableHours);
        setView(3);
    };

    const handleTimeClick = (time: string) => {
        setView(4);
    };

    const handleSendClick = () => {
        setView(5);
    };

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
                <Box sx={{display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '1rem'}}>
                    <Logo/>
                    <Typography
                        variant="h6"
                        sx={{
                            marginLeft: '0.05rem',
                            fontSize: '1.875rem',
                            fontWeight: 600,
                            textAlign: 'left',
                            lineHeight: '5rem',
                            color: 'black',
                        }}
                    >
                        Diginnovain
                    </Typography>
                </Box>
                <Box sx={{flexGrow: 1}}/>
                {menuItems.map((item) => (
                    <Box
                        key={item.label}
                        component={Link}
                        href={item.path}
                        sx={{
                            fontSize: '1rem',
                            fontWeight: 600,
                            marginLeft: '1rem',
                            color: 'black',
                            cursor: 'pointer',
                            textDecoration: 'none',
                            boxSizing: 'border-box',
                            '&:hover': {
                                color: 'black',
                            },
                            ml: '4.5rem',
                        }}
                    >
                        {item.label}
                    </Box>
                ))}
                <Button
                    variant="outlined"
                    sx={{
                        borderRadius: '1.5625rem',
                        padding: '0.625rem 1.25rem',
                        backgroundColor: 'white',
                        fontSize: '0.75rem',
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
                    onClick={handleRequestDemo}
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
                <Logo/>
                <Typography
                    variant="h6"
                    sx={{
                        fontSize: '1.875rem',
                        fontWeight: 600,
                        textAlign: 'left',
                        lineHeight: '5rem',
                        color: 'black',
                    }}
                >
                    Diginnovain
                </Typography>
                <Box sx={{flexGrow: 1}}/>
                {menuItems.map((item) => (
                    <Box
                        key={item.label}
                        component={Link}
                        href={item.path}
                        sx={{
                            fontSize: '1rem',
                            fontWeight: 600,
                            marginLeft: '1rem',
                            color: 'black',
                            cursor: 'pointer',
                            textDecoration: 'none',
                            boxSizing: 'border-box',
                            '&:hover': {
                                color: 'black',
                            },
                        }}
                    >
                        {item.label}
                    </Box>
                ))}
                <Button
                    variant="outlined"
                    sx={{
                        borderRadius: '1.5625rem',
                        padding: '0.625rem 1.25rem',
                        backgroundColor: 'white',
                        fontSize: '0.75rem',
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
                    onClick={handleRequestDemo}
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
                <Box sx={{display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '1rem'}}>
                    <Logo/>
                    <Typography
                        variant="h6"
                        sx={{
                            marginLeft: '0.05rem',
                            fontSize: '1.875rem',
                            fontWeight: 600,
                            textAlign: 'left',
                            lineHeight: '5rem',
                            color: 'black',
                        }}
                    >
                        Diginnovain
                    </Typography>
                </Box>
                <IconButton color="inherit" onClick={toggleDrawer} sx={{marginLeft: 'auto'}}>
                    {isOpen ? <CloseIcon/> : <MenuIcon/>}
                </IconButton>
            </Toolbar>
        );
    }

    return (
        <Box
            sx={{
                position: 'sticky',
                top: 0,
                left: 0,
                zIndex: 1000,
                width: '100%',
                borderColor: 'transparent',
            }}
        >
            <Box
                sx={{
                    backgroundColor: 'transparent',
                    backgroundImage: 'linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 100%)',
                    color: 'black',
                    height: '5rem',
                    margin: '0 auto',
                    boxShadow: 'none',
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
                                padding: '0.625rem',
                                border: 'none',
                                boxSizing: 'border-box',
                            }}
                        >
                            <Box
                                sx={{display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: '1rem'}}>
                                <Logo/>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontSize: '1.25rem',
                                        fontWeight: 600,
                                        color: 'black',
                                        boxSizing: 'border-box',
                                    }}
                                >
                                    Diginnovain
                                </Typography>
                            </Box>
                            <IconButton color="inherit" onClick={toggleDrawer}>
                                <CloseIcon/>
                            </IconButton>
                        </Box>
                        <List>
                            {menuItems.map((item) => (
                                <ListItem key={item.label}>
                                    <Typography
                                        component={Link}
                                        href={item.path}
                                        variant="body1"
                                        sx={{
                                            fontSize: '1rem',
                                            marginLeft: '1rem',
                                            color: 'black',
                                            boxSizing: 'border-box',
                                            cursor: 'pointer',
                                            textDecoration: 'none',
                                        }}
                                    >
                                        {item.label}
                                    </Typography>
                                </ListItem>
                            ))}
                            <ListItem>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        borderRadius: '1.5625rem',
                                        padding: '0.625rem 1.25rem',
                                        backgroundColor: 'white',
                                        fontSize: '0.75rem',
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
                                    onClick={handleRequestDemo}
                                >
                                    REQUEST DEMO
                                </Button>
                            </ListItem>
                        </List>
                    </Box>
                </Drawer>
            )}
            {view !== 0 && (
                <Box
                    sx={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 1300,
                    }}
                >
                    <Box
                        ref={modalRef}
                        sx={{
                            padding: '1.25rem',
                            borderRadius: '0.5rem',
                            minWidth: '18.75rem',
                            maxWidth: '37.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        {view === 1 && <Openchat/>}
                        {view === 2 && (
                            <Box
                                sx={{
                                    padding: '1.25rem',
                                    borderRadius: '0.5rem',
                                    boxShadow: '0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)',
                                    minWidth: '18.75rem',
                                    maxWidth: '37.5rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    backgroundColor: 'white'
                                }}
                            >
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DateCalendar onChange={handleDateClick}/>
                                </LocalizationProvider>
                            </Box>
                        )}
                        {view === 3 &&
                            <RenderTimeOptions setView={setView} handleTimeClick={handleTimeClick} hours={hours}/>}
                        {view === 4 &&
                            <RequestDemoForm date={selectedDate!} setView={setView}/>}
                        {view === 5 && (
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    padding: "1.5rem",
                                    borderRadius: "1rem",
                                    boxShadow: "0px 12px 32px rgba(0, 0, 0, 0.15)",
                                    backgroundColor: "white",
                                    maxWidth: "400px",
                                    textAlign: "center",
                                    background: "linear-gradient(135deg, #f9fafc, #ffffff)",
                                }}
                            >
                                <Typography variant="h5" fontWeight={700} color="primary" gutterBottom>
                                    🎉 Thank You!
                                </Typography>
                                <Typography variant="body1" sx={{marginBottom: "1.5rem", color: "text.secondary"}}>
                                    Your request has been submitted successfully. We will get in touch with you soon.
                                </Typography>
                                <Button
                                    onClick={() => setView(0)}
                                    variant="contained"
                                    sx={{
                                        backgroundColor: "#1a73e8",
                                        color: "white",
                                        padding: "0.75rem 1.5rem",
                                        borderRadius: "0.75rem",
                                        fontWeight: 600,
                                        textTransform: "none",
                                        "&:hover": {backgroundColor: "#1558b3"},
                                    }}
                                >
                                    Close
                                </Button>
                            </Box>
                        )}
                    </Box>
                </Box>
            )}
        </Box>
    );
};

export default Header;