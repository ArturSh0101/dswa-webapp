"use client";

import React, { useState, useEffect, useLayoutEffect } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/system';
import Menu from './Menu';
import Homeinfo from './Homeinfo';
import Homefooter from './Homefooter';
import AddWeekNumber from './AddWeekNumber';
import RenderTimeOptions from '@/components/features/RenderTimeOptions';
import RequestDemoForm from './RequestDemoForm';
import { navigation } from '@/utils/constants';
import Hours from '@/utils/helpers/hours';

const Home: React.FC = () => {
  const [checkedLink, setCheckedLink] = useState('home');
  const [view, setView] = useState<number>(0);
  const [date, setDate] = useState<Date>(new Date());
  const [hours, setHours] = useState<any[]>([]);

  useLayoutEffect(() => {
    const windowScrollPosition = window.scrollY;
    navigation.forEach(({ link }: { link: string }) => {
      const element = document.getElementById(link);
      if (element) {
        if (windowScrollPosition >= element.offsetTop - 86) {
          if (checkedLink !== link) setCheckedLink(link);
          return;
        }
      }
    });
  }, [checkedLink]);

  useEffect(() => {
    const handleScroll = () => {
      const windowScrollPosition = window.scrollY;
      for (let i = navigation.length - 1; i >= 0; i--) {
        const element = document.getElementById(navigation[i].link);
        if (element && windowScrollPosition >= element.offsetTop - 86) {
          setCheckedLink(navigation[i].link);
          return;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const funOpen = () => setView(view === 1 ? 0 : 1);

  const handleDateClick = (date: any) => {
    const newDate = new Date(date);
    const result = Hours.find((i: any) => i.index === newDate.getDay());
    setHours(result.arr);
    setDate(date);
    setView(2);
  };

  const handleTimeClick = (time: string) => {
    const item = +time.split(":")[0];
    const x = new Date(date);
    x.setHours(item);
    setDate(x);
    setView(3);
  };

  return (
    <div>
      <header style={{ position: 'sticky', top: 0, left: 0, zIndex: 1000 }}>
        <Menu funOpen={funOpen} />
      </header>
      <StyledBox>
        <Homeinfo />
        {view === 1 && (
          <StyledCalendarContainer>
            <AddWeekNumber onDateClick={handleDateClick} />
          </StyledCalendarContainer>
        )}
      </StyledBox>
      <Homefooter />
      {view === 2 && (
        <StyledOptionsContainer>
          <RenderTimeOptions setView={setView} handleTimeClick={handleTimeClick} hours={hours} />
        </StyledOptionsContainer>
      )}
      {view === 3 && (
        <StyledFormContainer>
          <RequestDemoForm date={date} setView={setView} />
        </StyledFormContainer>
      )}
    </div>
  );
};

const StyledBox = styled(Box)({
  backgroundImage: 'url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)',
  backgroundSize: '100%',
  backgroundRepeat: 'none',
  position: 'relative',
});

const StyledCalendarContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  zIndex: 9999,
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
});

const StyledOptionsContainer = styled(Box)({
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
});

const StyledFormContainer = styled(Box)({
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 9999,
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
});

export default Home;
