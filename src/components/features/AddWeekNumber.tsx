import React from 'react';
import Box from '@mui/material/Box';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import dayjs, { Dayjs } from 'dayjs';

interface AddWeekNumberProps {
  onDateClick: (date: Date) => void;
}

const AddWeekNumber: React.FC<AddWeekNumberProps> = ({ onDateClick }) => {
  const handleDateChange = (date: Dayjs | null) => {
    if (date) {
      onDateClick(date.toDate());
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          backgroundColor: 'white',
          padding: '1.25rem',
          borderRadius: '0.5rem',
          boxShadow: '0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)',
          minWidth: '18.75rem',
          maxWidth: '37.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <DateCalendar onChange={handleDateChange} />
      </Box>
    </LocalizationProvider>
  );
};

export default AddWeekNumber;
