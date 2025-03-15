import React, {useState} from 'react';
import {Box, Typography, TextField, IconButton, Button, Divider, Alert} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import axios from "axios";

interface RequestDemoFormProps {
    date?: Date;
    setView: (view: number) => void;
    onClose?: () => void;
}

interface FormValues {
    emails: { email: string }[];
}

const RequestDemoForm: React.FC<RequestDemoFormProps> = ({ setView, date }) => {
    const { control, handleSubmit, reset } = useForm<FormValues>({
        defaultValues: { emails: [{ email: '' }] },
    });

    const [error, setError] = useState<string>();

    const { fields, append, remove } = useFieldArray({ control, name: 'emails' });

    const handleAddEmail = () => append({ email: '' });

    const handleSend = async (data: FormValues) => {

        try {
            const response = await axios.post(
                "https://www.diginnovain.com/api/calendar",
                {
                    date: date,
                    emails: data.emails,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            const json = response.data;

            if (json.success) {
                setView(5);
                setError("");
                reset();
            }
        } catch (error) {
            setError("An unexpected error occurred.")
        }
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: 4,
                borderRadius: 4,
                boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.15)',
                bgcolor: '#ffffff',
                width: '100%',
                maxWidth: 500,
                textAlign: 'center',
                background: 'linear-gradient(135deg, #fafbfc, #ffffff)',
            }}
        >
            <Box display="flex" justifyContent="space-between" alignItems="center" width="100%" mb={2}>
                <Typography variant="h5" fontWeight={700} color="text.primary">
                    Request a Demo
                </Typography>
                <IconButton onClick={() => setView(0)} sx={{ color: 'grey.600' }}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <Divider sx={{ width: '100%', mb: 2 }} />
            <Box component="form" onSubmit={handleSubmit(handleSend)} sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {fields.map((field, index) => (
                    <Box key={field.id} display="flex" alignItems="center" gap={1}>
                        <Controller
                            name={`emails.${index}.email`}
                            control={control}
                            rules={{ required: 'Email is required' }}
                            render={({ field, fieldState: { error } }) => (
                                <TextField
                                    fullWidth
                                    type="email"
                                    label="Email Address"
                                    {...field}
                                    error={!!error}
                                    helperText={error?.message}
                                    variant="filled"
                                    size="medium"
                                    sx={{ backgroundColor: '#f5f7fa', boxShadow: 1 }}
                                />
                            )}
                        />
                        {fields.length > 1 && (
                            <IconButton onClick={() => remove(index)} sx={{ color: 'error.main' }}>
                                <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                        )}
                    </Box>
                ))}
                <Button
                    type="button"
                    onClick={handleAddEmail}
                    color="primary"
                    variant="text"
                    sx={{ borderRadius: 2, textTransform: 'none', py: 1, fontWeight: 600, }}
                    startIcon={<AddCircleOutlineIcon />}
                >
                    Add More Emails
                </Button>
                {error && <Alert severity="error">{error}</Alert>}
                <Divider sx={{ width: '100%', mt: 2 }} />
                <Box display="flex" justifyContent="space-between" width="100%" mt={2}>
                    <Button
                        type="button"
                        onClick={() => setView(3)}
                        color="error"
                        variant="text"
                        sx={{ textTransform: 'none', fontWeight: 600 }}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        sx={{ textTransform: 'none', px: 3, py: 1, borderRadius: 2, fontWeight: 600, backgroundColor: '#1a73e8', '&:hover': { backgroundColor: '#0f5bb5' } }}
                    >
                        Send Request
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default RequestDemoForm;