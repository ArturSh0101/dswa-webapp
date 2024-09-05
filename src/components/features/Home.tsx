"use client";

import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Button } from "@mui/material";
import Menu from "./Menu";
import Homeinfo from "./Homeinfo";
import Footer from "./Footer";
import Chat from "./Chat";
import { Openchat } from "./Openchat";
import RenderTimeOptions from "./RenderTimeOptions";
import RequestDemoForm from "./RequestDemoForm";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";

const Home: React.FC = () => {
  const [view, setView] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [hours, setHours] = useState<string[]>([]);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const handleChatOpen = () => {
    setView(1);
  };

  const handleRequestDemo = () => {
    setView(2);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const availableHours = [
      "1:00 AM",
      "2:00 AM",
      "3:00 AM",
      "4:00 AM",
      "5:00 AM",
      "6:00 AM",
      "7:00 AM",
      "8:00 AM",
      "9:00 AM",
      "10:00 AM",
      "11:00 AM",
      "12:00 PM",
      "1:00 PM",
      "2:00 PM",
      "3:00 PM",
      "4:00 PM",
      "5:00 PM",
      "6:00 PM",
      "7:00 PM",
      "8:00 PM",
      "9:00 PM",
      "10:00 PM",
      "11:00 PM",
      "12:00 AM",
    ];
    setHours(availableHours);
    setView(3);
  };

  const handleTimeClick = (time: string) => {
    setView(4);
  };

  const handleSendClick = () => {
    setView(5);
  };

  const handleClose = () => {
    setView(0);
  };

  useEffect(() => {
    const handleFocusOut = (event: FocusEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node) &&
        !innerRef.current?.contains(event.target as Node)
      ) {
        handleClose(); // Close modal when focus is lost and the click is outside
      }
    };

    if (view !== 0) {
      document.addEventListener("focusout", handleFocusOut, true);
    }

    return () => {
      document.removeEventListener("focusout", handleFocusOut, true);
    };
  }, [view]);

  return (
    <div>
      <Menu funOpen={handleRequestDemo} />
      <Box
        sx={{
          backgroundImage:
            "url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 600px",
        }}
      >
        <Homeinfo />
        <Footer />
      </Box>

      <Chat onClick={handleChatOpen} />

      {view !== 0 && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1300,
          }}
          tabIndex={-1} // Ensure the Box is focusable
          ref={modalRef}
        >
          <Box
            ref={innerRef} // Ref for inner modal content
            sx={{
              padding: "1.25rem",
              borderRadius: "0.5rem",
              minWidth: "18.75rem",
              maxWidth: "37.5rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              backgroundColor: "white",
            }}
            tabIndex={0} // Make inner Box focusable
          >
            {view === 1 && <Openchat />}
            {view === 2 && (
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DateCalendar onChange={handleDateClick} />
              </LocalizationProvider>
            )}
            {view === 3 && (
              <RenderTimeOptions
                setView={setView}
                handleTimeClick={handleTimeClick}
                hours={hours}
              />
            )}
            {view === 4 && (
              <RequestDemoForm
                date={selectedDate!}
                setView={setView}
                onSendClick={handleSendClick}
              />
            )}
            {view === 5 && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "1.25rem",
                  borderRadius: "0.5rem",
                  boxShadow: "0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)",
                  backgroundColor: "white",
                }}
              >
                <Typography variant="h5">Thank you!</Typography>
                <Typography variant="body1" sx={{ marginBottom: "1.25rem" }}>
                  Your request has been submitted successfully. We will contact
                  you soon.
                </Typography>
                <Button
                  onClick={handleClose}
                  variant="contained"
                  color="primary"
                >
                  Close
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      )}
    </div>
  );
};

export default Home;
