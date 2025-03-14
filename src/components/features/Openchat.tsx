import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import axios from "axios";
import { Box, Typography, TextField, Button } from "@mui/material";

interface MyFormValues {
  fullName: string;
  email: string;
  yourMessage: string;
}

export const Openchat: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<MyFormValues>();
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit: SubmitHandler<MyFormValues> = async (values) => {
    try {
      const response = await axios.post(
        "https://www.diginnovain.com/api/calendar",
        {
          name: values.fullName,
          email: values.email,
          message: values.yourMessage,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const json = response.data;

      if (json.success) {
        setIsSuccess(true);
        setMessage(json.message);
        reset();
      } else {
        setIsSuccess(false);
        setMessage(json.message);
      }
    } catch (error) {
      setIsSuccess(false);

      if (axios.isAxiosError(error)) {
        setMessage(
          error.response?.data?.message ||
            "Server Error. Please try again later."
        );
      } else if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("An unexpected error occurred.");
      }
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "white",
        width: "20.625rem",
        borderRadius: "0.5rem 0.5rem 0 0",
        position: "fixed",
        top: "6.25rem",
        right: "1.25rem",
        
      }}
    >
      <Box
        sx={{
          backgroundColor: "#4f46e5",
          color: "white",
          textAlign: "center",
          width: "100%",
          borderRadius: "0.5rem 0.5rem 0 0",
          paddingBottom: "0.625rem",
          height: "6.25rem",
          paddingTop: "1.25rem",
        }}
      >
        <Typography component="h1" sx={{ margin: 0, fontSize: "1.5rem" }}>
          How can we help?
        </Typography>
        <Typography component="p" sx={{ marginTop: "0.3125rem", fontSize: "1rem" }}>
          We usually respond in a few hours
        </Typography>
      </Box>

      {isSuccess ? (
        <Box
          sx={{
            textAlign: "center",
            padding: "1.25rem",
            backgroundColor: "#dff0d8",
            borderRadius: "0.25rem",
            
          }}
        >
          <Typography variant="h6" color="green">
            Message sent successfully
          </Typography>
          <Typography>{message}</Typography>
          <Button
            sx={{ marginTop: "0.125rem", color: "#4f46e5" }}
            onClick={() => {
                setIsSuccess(false);
                setMessage("");
                reset();
            }}
          >
            Go back
          </Button>
        </Box>
      ) : (
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ p: "1.25rem" ,
            display:'flex',
            justifyContent:'center',
            alignContent:'center',
            flexWrap:'wrap'}}

        >
          <Box sx={{ mb: "1.25rem",width:'330px' }}>
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              {...register("fullName", {
                required: "Required",
                maxLength: {
                  value: 30,
                  message: "Must be 30 characters or less",
                },
              })}
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
            />
          </Box>

          <Box sx={{ mb: "1.25rem",width:'330px' }}>
            <TextField
              fullWidth
              label="Email"
              variant="outlined"
              type="email"
              {...register("email", {
                required: "Required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                  message: "Invalid email address",
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Box>

          <Box sx={{ mb: "1.25rem",width:'330px' }}>
            <TextField
              fullWidth
              label="Your Message"
              variant="outlined"
              multiline
              rows={4}
              {...register("yourMessage", { required: "Required" })}
              error={!!errors.yourMessage}
              helperText={errors.yourMessage?.message}
            />
          </Box>

          <Button
            type="submit"
            disabled={isSubmitting}
            variant="contained"
            sx={{
              background: "#6366f1",
              padding: "1rem 7rem",
              margin:'0.625rem auto',
              borderRadius: "0.25rem",
              border: "0.1875rem solid #6366f1",
              "&:hover": {
                backgroundColor: "white",
                color: "#6366f1",
                borderColor: "#6366f1",
              },
              "&:disabled": {
                backgroundColor: "#6366f1",
                cursor: "not-allowed",
              },
            }}
          >
            {isSubmitting ? "Sending..." : "Submit"}
          </Button>

          {message && !isSuccess && (
            <Typography color="error" sx={{ marginTop: "0.125rem" }}>
              {message}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};
