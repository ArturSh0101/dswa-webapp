"use client";

import React, { FC, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import axios from "axios";
import { Email, InputEmails } from "@/components/shared/InputEmails";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  CircularProgress,
  IconButton,
  Typography,
  TextField,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

interface Props {
  date: Date;
  setView: (value: ((prevState: number) => number) | number) => void;
}

const RequestDemoForm: FC<Props> = ({ date, setView }) => {
  const {
    setValue,
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm({
    mode: "onSubmit",
    defaultValues: { emails: [{ label: "Email Address", value: "" }] },
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [Message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const { emails } = useWatch({ control });

  const onSubmit = async () => {
    await axios
      .post(
        "https://diginnovain.com/api/calendar",
        {
          date,
          emails,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      )
      .then(async (response) => {
        let json = await response.data;
        if (json.success) {
          setIsSuccess(true);
          setMessage(json.message);
          reset();
        } else {
          setIsSuccess(false);
          setMessage(json.message);
        }
      })
      .catch((error) => {
        setIsSuccess(false);
        setMessage("Client Error. Please check the console.log for more info");
        console.log(error);
      });
  };

  return (
    <Box>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>
          Request Demo
          <IconButton
            aria-label="close"
            onClick={() => setView(0)}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {!isSubmitSuccessful && (
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <InputEmails
                emails={emails as Email[]}
                setFieldValue={setValue}
                errors={errors}
                register={register}
              />
              <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
                <Button variant="outlined" color="error" onClick={() => setView(2)}>
                  Back
                </Button>
                <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                  {isSubmitting ? <CircularProgress size={24} /> : "Send"}
                </Button>
              </Box>
            </form>
          )}
          {isSubmitSuccessful && isSuccess && (
            <Box textAlign="center" py={5}>
              <CheckCircleOutlineIcon color="success" sx={{ fontSize: 60 }} />
              <Typography variant="h6" color="success.main" sx={{ py: 2 }}>
                Request sent successfully
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {Message}
              </Typography>
              <Button variant="contained" color="primary" onClick={() => reset()} sx={{ mt: 3 }}>
                Go back
              </Button>
            </Box>
          )}
          {isSubmitSuccessful && !isSuccess && (
            <Box textAlign="center" py={5}>
              <ErrorOutlineIcon color="error" sx={{ fontSize: 60 }} />
              <Typography variant="h6" color="error.main" sx={{ py: 2 }}>
                Oops, Something went wrong!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {Message}
              </Typography>
              <Button variant="contained" color="primary" onClick={() => reset()} sx={{ mt: 3 }}>
                Go back
              </Button>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default RequestDemoForm;
