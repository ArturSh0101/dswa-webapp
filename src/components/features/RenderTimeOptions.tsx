import React from 'react';
import { Box, Typography, Button } from '@mui/material';

interface RenderTimeOptionsProps {
  setView: (view: number) => void;
  handleTimeClick: (time: string) => void;
  hours: string[];
}

const RenderTimeOptions: React.FC<RenderTimeOptionsProps> = ({ setView, handleTimeClick, hours }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
        minWidth: '300px',
        maxWidth: '400px',
        maxHeight: '70vh',
        overflowY: 'auto',
      }}
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '20px',
        }}
      >
        <Typography variant="h6">Select a Time:</Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
          gap: '10px',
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
              minWidth: '80px',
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
        onClick={() => setView(0)}
        sx={{
          color: 'red',
          marginTop: '20px',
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
