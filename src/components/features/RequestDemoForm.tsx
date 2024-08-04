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
  const [errors, setErrors] = useState<boolean[]>([false]);

  const handleAddEmail = () => {
    setEmails([...emails, '']);
    setErrors([...errors, false]);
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
      onSendClick();
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '1.25rem',
        borderRadius: '0.5rem',
        boxShadow: '0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)',
        backgroundColor: 'white',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          marginBottom: '1.25rem',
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
          gap: '0.625rem',
        }}
      >
        {emails.map((email, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.625rem',
            }}
          >
            <TextField
              type="email"
              label="Email address"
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
                marginLeft: '0.625rem',
                fontSize: '1.25rem',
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
            marginTop: '0.625rem',
          }}
        >
          <AddCircleOutlineIcon />
        </Button>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '1.25rem',
          }}
        >
          <Button
            onClick={() => setView(3)}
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
