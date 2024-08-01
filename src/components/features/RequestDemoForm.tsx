import React from 'react';
import { Box, Typography, Button, TextField, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import { Close as CloseIcon } from '@mui/icons-material';

interface RequestDemoFormProps {
  date: Date;
  setView: (view: number) => void;
  onSendClick: () => void;
}

const RequestDemoForm: React.FC<RequestDemoFormProps> = ({ date, setView, onSendClick }) => {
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
      <StyledHeader>
        <Typography variant="h6">Request Demo</Typography>
        <IconButton onClick={() => setView(0)}>
          <CloseIcon />
        </IconButton>
      </StyledHeader>
      <StyledForm>
        <Typography variant="body1">Email Address</Typography>
        <TextField type="email" fullWidth />
        <StyledButtonContainer>
          <StyledBackButton onClick={() => setView(2)}>Back</StyledBackButton>
          <StyledSendButton onClick={onSendClick}>Send</StyledSendButton>
        </StyledButtonContainer>
      </StyledForm>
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
  position:'sticky',
  top:"100px",
  backgroundColor:'white'
});

const StyledHeader = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  width: '100%',
  backgroundColor: 'white',
  alignItems: 'center',
  marginBottom: '20px',
});

const StyledForm = styled(Box)({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
});

const StyledButtonContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '20px',
});

const StyledBackButton = styled(Button)({
  borderColor: '#111',
  color: 'red',
  '&:hover': {
    borderColor: '#000',
    color: '#000',
  },
});

const StyledSendButton = styled(Button)({
  backgroundColor: '#1976d2',
  color: '#fff',
  '&:hover': {
    backgroundColor: '#1565c0',
  },
});

export default RequestDemoForm;
