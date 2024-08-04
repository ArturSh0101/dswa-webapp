"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import Menu from './Menu';
import Homeinfo from './Homeinfo';
import Homefooter from './Homefooter';
import Chat from './Chat';
import { Openchat } from './Openchat';
import AddWeekNumber from './AddWeekNumber';
import RenderTimeOptions from './RenderTimeOptions';
import RequestDemoForm from './RequestDemoForm';
import ThankYouMessage from './ThankYouMessage';

const Home: React.FC = () => {
  const [view, setView] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [hours, setHours] = useState<string[]>([]);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const handleChatOpen = () => {
    setView(1);
  };

  const handleRequestDemo = () => {
    setView(2);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const availableHours = [
      '1:00 AM','2:00 AM','3:00 AM','4:00 AM','5:00 AM','6:00 AM','7:00 AM',
      '8:00 AM','9:00 AM','10:00 AM', '11:00 AM','12:00 PM', '1:00 PM', '2:00 PM',
      '3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM', 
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

  const handleClose = () => {
    setView(0);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };

    if (view !== 0) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [view]);

  return (
    <div>
      <Menu funOpen={handleRequestDemo} />
      <Box
        sx={{
          backgroundImage: 'url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)',
          backgroundSize: '81.25rem 28.125rem',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Homeinfo />
        <Homefooter />
      </Box>

      <Chat onClick={handleChatOpen} />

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
            {view === 1 && <Openchat />}
            {view === 2 && <AddWeekNumber onDateClick={handleDateClick} />}
            {view === 3 && <RenderTimeOptions setView={setView} handleTimeClick={handleTimeClick} hours={hours} />}
            {view === 4 && <RequestDemoForm date={selectedDate!} setView={setView} onSendClick={handleSendClick} />}
            {view === 5 && <ThankYouMessage setView={setView} />}
          </Box>
        </Box>
      )}
    </div>
  );
};

export default Home;
