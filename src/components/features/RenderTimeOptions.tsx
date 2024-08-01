import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/system';

interface RenderTimeOptionsProps {
  setView: (view: number) => void;
  handleTimeClick: (time: string) => void;
  hours: string[];
}

const RenderTimeOptions: React.FC<RenderTimeOptionsProps> = ({ setView, handleTimeClick, hours }) => {
  return (
    <StyledContainer>
      <StyledHeader>
        <Typography variant="h6">Select a Time:</Typography>
      </StyledHeader>
      <StyledGridContainer>
        {hours.map((time) => (
          <StyledButton key={time} onClick={() => handleTimeClick(time)}>
            {time}
          </StyledButton>
        ))}
      </StyledGridContainer>
      <StyledBackButton onClick={() => setView(0)}>Back</StyledBackButton>
    </StyledContainer>
  );
};

const StyledContainer = styled(Box)({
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
});

const StyledHeader = styled(Box)({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '20px',
});

const StyledGridContainer = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
  gap: '10px',
  width: '100%',
  justifyItems: 'center',
});

const StyledButton = styled(Button)({
  backgroundColor: '#1976d2',
  color: '#fff',
  minWidth: '100px',
  '&:hover': {
    backgroundColor: '#1565c0',
  },
});

const StyledBackButton = styled(Button)({
  color: 'red',
  marginTop: '20px',
  width: '100%',
  '&:hover': {
    color: 'darkred',
  },
});

export default RenderTimeOptions;
