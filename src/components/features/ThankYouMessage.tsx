import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { styled } from '@mui/system';

interface ThankYouMessageProps {
  setView: (view: number) => void;
}

const ThankYouMessage: React.FC<ThankYouMessageProps> = ({ setView }) => {
  return (
    <div style={
      { position: 'fixed',
      top: 0 ,
      left:0 , 
      width:'100vw',
      height: '100vh', 
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1300,
       }}>
      <StyledContainer>
        <Typography variant="h5">Thank you!</Typography>
        <Typography variant="body1" style={{ marginBottom: '20px' }}>
          Your request has been submitted successfully. We will contact you soon.
        </Typography>
        <Button onClick={() => setView(0)} variant="contained" color="primary">
          Close
        </Button>
      </StyledContainer>
    </div>
  );
};

const StyledContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
  backgroundColor: 'white',
});

export default ThankYouMessage;
