"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/system';
import Menu from './Menu';
import Homeinfo from './Homeinfo';
import Homefooter from './Homefooter';
import Chat from './Chat';
import {Openchat }from './Openchat';
import AddWeekNumber from './AddWeekNumber';
import RenderTimeOptions from './RenderTimeOptions';
import RequestDemoForm from './RequestDemoForm';
import ThankYouMessage from './ThankYouMessage';

const Home: React.FC = () => {
  const [view, setView] = useState<number>(0); // 0: none, 1: Openchat, 2: AddWeekNumber, 3: RenderTimeOptions, 4: RequestDemoForm, 5: ThankYouMessage
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [hours, setHours] = useState<string[]>([]);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const handleChatOpen = () => {
    setView(1); // Show Openchat when the chat icon is clicked
  };

  const handleRequestDemo = () => {
    setView(2); // Show AddWeekNumber when Request Demo is clicked
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const availableHours = ['10:00 AM', '11:00 AM', '01:00 PM', '03:00 PM']; // Example times
    setHours(availableHours);
    setView(3); // Switch to RenderTimeOptions view
  };

  const handleTimeClick = (time: string) => {
    console.log(`Selected time: ${time}`);
    setView(4); // Switch to RequestDemoForm view
  };

  const handleSendClick = () => {
    setView(5); // Switch to ThankYouMessage view
  };

  const handleClose = () => {
    setView(0); // Close the modal
  };

  // Close the modal if clicked outside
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
      <StyledBox>
        <Homeinfo />
        <Homefooter />
      </StyledBox>

      <Chat onClick={handleChatOpen} />

      {view !== 0 && (
        <StyledOverlay>
          <StyledModalContent ref={modalRef}>
            {view === 1 && <Openchat />}
            {view === 2 && <AddWeekNumber onDateClick={handleDateClick} />}
            {view === 3 && <RenderTimeOptions setView={setView} handleTimeClick={handleTimeClick} hours={hours} />}
            {view === 4 && <RequestDemoForm date={selectedDate!} setView={setView} onSendClick={handleSendClick} />}
            {view === 5 && <ThankYouMessage setView={setView} />}
          </StyledModalContent>
        </StyledOverlay>
      )}
    </div>
  );
};

const StyledBox = styled(Box)({
  backgroundImage: 'url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)',
  backgroundSize: '100%',
  backgroundRepeat: 'no-repeat',
});

const StyledOverlay = styled(Box)({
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
});

const StyledModalContent = styled(Box)({
  padding: '20px',
  borderRadius: '8px',
  minWidth: '300px',
  maxWidth: '600px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
});

export default Home;
