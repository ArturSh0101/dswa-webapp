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
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
          minWidth: '300px',
          maxWidth: '600px',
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
