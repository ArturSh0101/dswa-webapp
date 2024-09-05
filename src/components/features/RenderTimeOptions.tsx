import React from 'react';
import { Box, Typography, Button } from '@mui/material';

interface RenderTimeOptionsProps {
  setView: (view: number) => void;
  handleTimeClick: (time: string) => void;
  hours: string[];
  onClick?:(e: { stopPropagation: () => any; }) =>void
}

const RenderTimeOptions: React.FC<RenderTimeOptionsProps> = ({ setView, handleTimeClick, hours }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '1.25rem',
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)',
        minWidth: '18.75rem',
        maxWidth: '25rem',
        maxHeight: '70vh',
        overflowY: 'auto',
      }}
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '1.25rem',
        }}
      >
        <Typography variant="h6">Select a Time:</Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(5rem, 1fr))',
          gap: '0.625rem',
          width: '100%',
          justifyItems: 'center',
        }}
      >
        {hours.map((time) => (
          <Button
            key={time}
            onClick={() => handleTimeClick(time)}
            sx={{
              backgroundColor: '#1976d2',
              color: '#fff',
              minWidth: '5rem',
              '&:hover': {
                backgroundColor: '#1565c0',
              },
            }}
          >
            {time}
          </Button>
        ))}
      </Box>
      <Button
        onClick={() => setView(2)}
        sx={{
          color: 'red',
          marginTop: '1.25rem',
          width: '100%',
          '&:hover': {
            color: 'darkred',
          },
        }}
      >
        Back
      </Button>
    </Box>
  );
};

export default RenderTimeOptions;
