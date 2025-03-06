import React from 'react';
import {Box, Typography, TextField, IconButton, Button} from '@mui/material';
import {Close as CloseIcon} from '@mui/icons-material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import {useForm, Controller, useFieldArray} from 'react-hook-form';

interface RequestDemoFormProps {
    date?: Date;
    setView: (view: number) => void;
    onSendClick: () => void;
    onClose?: () => void
}

interface FormValues {
    emails: { email: string }[];
}

const RequestDemoForm: React.FC<RequestDemoFormProps> = ({date, setView, onSendClick, onClose}) => {
    const {control, handleSubmit, reset} = useForm<FormValues>({
        defaultValues: {
            emails: [{email: ''}],
        },
    });

    const {fields, append, remove} = useFieldArray({
        control,
        name: 'emails',
    });

    const handleAddEmail = () => {
        append({email: ''});
    };

    const handleSendClick = (data: FormValues) => {
        const emailErrors = data.emails.some(({email}) => email.trim() === '');

        if (!emailErrors) {
            onSendClick();
            reset();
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
                    <CloseIcon/>
                </IconButton>
            </Box>
            <Box
                component="form"
                onSubmit={handleSubmit(handleSendClick)}
                sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.625rem',
                }}
            >
                {fields.map((field, index) => (
                    <Box
                        key={field.id}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.625rem',
                        }}
                    >
                        <Controller
                            name={`emails.${index}.email`}
                            control={control}
                            rules={{required: 'Email is required'}}
                            render={({field, fieldState: {error}}) => (
                                <TextField
                                    type="email"
                                    label="Email address"
                                    fullWidth
                                    {...field}
                                    error={!!error}
                                    helperText={error ? error.message : ''}
                                />
                            )}
                        />
                        <IconButton
                            onClick={() => remove(index)}
                            sx={{
                                color: '#F4364C',
                                fontSize: '1rem',
                                padding: 0
                            }}
                        >
                            <DeleteOutlineIcon fontSize={'small'}/>
                        </IconButton>
                    </Box>
                ))}
                <Button
                    type="button"
                    onClick={handleAddEmail}
                    sx={{
                        color: '#bdbdbd',
                        alignSelf: 'center',
                        marginTop: '0.625rem',
                    }}
                >
                    <AddCircleOutlineIcon/>
                </Button>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '1.25rem',
                    }}
                >
                    <Button
                        type="button"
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
                        type="submit"
                        sx={{
                            color: '#6366f1',
                            '&:hover': {
                                color: '#6366f1',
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
