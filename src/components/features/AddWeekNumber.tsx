import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { Box } from '@mui/material';
import { styled, Theme } from '@mui/system';

interface AddWeekNumberProps {
  onDateClick: (date: any) => void;
}

const AddWeekNumber: React.FC<AddWeekNumberProps> = ({ onDateClick }) => {
  const handleDateChange = (date: any) => {
    onDateClick(date);
  };

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      localeText={{
        calendarWeekNumberHeaderText: '#',
        calendarWeekNumberText: (weekNumber: any) => `${weekNumber}.`,
      }}
    >
      <StyledCalendarBox>
        <DateCalendar
          displayWeekNumber
          onChange={handleDateChange}
        />
      </StyledCalendarBox>
    </LocalizationProvider>
  );
};

const StyledCalendarBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  backgroundColor: 'white',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  position: 'relative',
  zIndex: 9999,
}));

export default AddWeekNumber;
