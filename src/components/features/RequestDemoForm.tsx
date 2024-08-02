import React, { useState } from 'react';
import { Box, Typography, TextField, IconButton, Button } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

interface RequestDemoFormProps {
  date: Date;
  setView: (view: number) => void;
  onSendClick: () => void;
}

const RequestDemoForm: React.FC<RequestDemoFormProps> = ({ date, setView, onSendClick }) => {
  const [emails, setEmails] = useState<string[]>(['']);
  const [errors, setErrors] = useState<boolean[]>([false]); // Array to track errors for each email field
  
  const handleAddEmail = () => {
    setEmails([...emails, '']);
    setErrors([...errors, false]); // Add a new error state for the new email field
  };

  const handleRemoveEmail = (index: number) => {
    const newEmails = emails.filter((_, i) => i !== index);
    const newErrors = errors.filter((_, i) => i !== index);
    setEmails(newEmails);
    setErrors(newErrors);
  };

  const handleEmailChange = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);

    // Clear error when email is entered
    if (value.trim() !== '') {
      const newErrors = [...errors];
      newErrors[index] = false;
      setErrors(newErrors);
    }
  };

  const handleSendClick = () => {
    const newErrors = emails.map((email) => email.trim() === '');
    setErrors(newErrors);

    if (!newErrors.includes(true)) {
      onSendClick(); // Only proceed if there are no errors
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
        backgroundColor: 'white',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          marginBottom: '20px',
        }}
      >
        <Typography variant="h6">Request Demo</Typography>
        <IconButton onClick={() => setView(0)}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {emails.map((email, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <TextField
              type="email"
              fullWidth
              value={email}
              onChange={(e) => handleEmailChange(index, e.target.value)}
              error={errors[index]}
              helperText={errors[index] ? 'Email is required' : ''}
            />
            <IconButton
              onClick={() => handleRemoveEmail(index)}
              sx={{
                color: 'red',
                padding: 0,
                marginLeft: '10px',
                fontSize: '20px',
              }}
            >
              <DeleteOutlineIcon />
            </IconButton>
          </Box>
        ))}
        <Button
          onClick={handleAddEmail}
          sx={{
            color: 'red',
            alignSelf: 'center',
            marginTop: '10px',
          }}
        >
          <AddCircleOutlineIcon />
        </Button>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '20px',
          }}
        >
          <Button
            onClick={() => setView(2)}
            sx={{
              color: 'red',
              '&:hover': {
                color: 'darkred',
              },
            }}
          >
            Back
          </Button>
          <Button
            onClick={handleSendClick}
            sx={{
              backgroundColor: '#1976d2',
              color: '#fff',
              '&:hover': {
                backgroundColor: '#1565c0',
              },
            }}
          >
            Send
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default RequestDemoForm;
