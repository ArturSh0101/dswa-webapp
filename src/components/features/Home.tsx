"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import Homeinfo from './Homeinfo';
import Footer from './Footer';
import Chat from './Chat';
// import { Openchat } from './Openchat';
// import RenderTimeOptions from './RenderTimeOptions';
// import RequestDemoForm from './RequestDemoForm';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs/AdapterDayjs';
// import { DateCalendar } from '@mui/x-date-pickers/DateCalendar/DateCalendar';

const Home: React.FC = () => {

  const modalRef = useRef<HTMLDivElement | null>(null);

  // const handleChatOpen = () => {
  //   setView(1);
  // };
  //
  // const handleClose = () => {
  //   setView(0);
  // };
  //
  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
  //       handleClose();
  //     }
  //   };
  //
  //   if (view !== 0) {
  //     document.addEventListener('mousedown', handleClickOutside);
  //   }
  //
  //   return () => {
  //     document.removeEventListener('mousedown', handleClickOutside);
  //   };
  // }, [view]);

  return (
    <div>
      <Box
        sx={{
          backgroundImage: 'url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% 600px',
        }}
      >
        <Homeinfo />
        <Footer />
      </Box>

      {/*<Chat onClick={handleChatOpen} />*/}

    </div>
  );
};

export default Home;
