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
        "https://diginnovain.com/api/mail",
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
        reset(); // Reset the form after successful submission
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

      console.error("Submission Error:", error);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "white",
        width: 330,
        borderRadius: "8px 8px 0 0",
        position: "fixed",
        top: 100,
        right: 20,
      }}
    >
      <Box
        sx={{
          backgroundColor: "#4f46e5",
          color: "white",
          textAlign: "center",
          width: "100%",
          borderRadius: "8px 8px 0 0",
          paddingBottom: "10px",
          height: "100px",
          paddingTop: "20px",
        }}
      >
        <Typography component="h1" sx={{ margin: 0, fontSize: "1.5rem" }}>
          How can we help?
        </Typography>
        <Typography component="p" sx={{ marginTop: "5px", fontSize: "1rem" }}>
          We usually respond in a few hours
        </Typography>
      </Box>

      {isSuccess ? (
        <Box
          sx={{
            textAlign: "center",
            padding: 20,
            backgroundColor: "#dff0d8",
            borderRadius: 4,
          }}
        >
          <Typography variant="h6" color="green">
            Message sent successfully
          </Typography>
          <Typography>{message}</Typography>
          <Button
            sx={{ marginTop: 2, color: "#4f46e5" }}
            onClick={() => setIsSuccess(false)}
          >
            Go back
          </Button>
        </Box>
      ) : (
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          sx={{ p: 2 }}
        >
          <Box sx={{ mb: 2 }}>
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

          <Box sx={{ mb: 2 }}>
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

          <Box sx={{ mb: 2 }}>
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
            color="primary"
            sx={{
              padding: "1rem 7rem",
              marginLeft: "10px",
              marginBottom: "10px",
              borderRadius: 4,
              border: "3px solid #6366f1",
              "&:hover": {
                backgroundColor: "white",
                color: "#6366f1",
                borderColor: "#6366f1",
              },
              "&:disabled": {
                backgroundColor: "#ccc",
                cursor: "not-allowed",
              },
            }}
          >
            {isSubmitting ? "Sending..." : "Submit"}
          </Button>

          {message && !isSuccess && (
            <Typography color="error" sx={{ marginTop: 2 }}>
              {message}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};
