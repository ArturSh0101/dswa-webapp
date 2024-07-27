import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { styled, Theme } from '@mui/system';

interface RenderTimeOptionsProps {
  setView: (view: number) => void;
  handleTimeClick: (time: string) => void;
  hours: string[];
}

const RenderTimeOptions: React.FC<RenderTimeOptionsProps> = ({ setView, handleTimeClick, hours }) => {
  return (
    <StyledOptionsContainer>
      <Typography variant="h6">Select a Time:</Typography>
      <StyledTimeList>
        {hours.map((hour) => (
          <StyledTimeButton key={hour} onClick={() => handleTimeClick(hour)}>
            {hour}
          </StyledTimeButton>
        ))}
      </StyledTimeList>
      <StyledBackButton onClick={() => setView(1)}>Back</StyledBackButton>
    </StyledOptionsContainer>
  );
};

const StyledOptionsContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  backgroundColor: 'white',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  textAlign: 'center',
  width: '300px',
  maxHeight: '400px',
  overflowY: 'auto',
}));

const StyledTimeList = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  marginTop: '10px',
});

const StyledTimeButton = styled(Button)({
  backgroundColor: 'black',
  color: 'white',
  padding: '10px',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: 'white',
    color: 'black',
    borderColor: 'black',
    borderWidth: '1px',
    borderStyle: 'solid',
  },
});

const StyledBackButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  marginTop: theme.spacing(2),
  color: 'red',
  borderColor: 'red',
  textTransform: 'none',
  '&:hover': {
    backgroundColor: 'white',
    borderColor: 'red',
  },
}));

export default RenderTimeOptions;
