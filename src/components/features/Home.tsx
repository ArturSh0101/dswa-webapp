import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Button } from "@mui/material";
import Homeinfo from "./Homeinfo";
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

  const handleChatOpen = () => {
    setView(1);
  };

  const handleRequestDemo = () => {
    setView(2);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const availableHours = [
      '1:00 AM', '2:00 AM', '3:00 AM', '4:00 AM', '5:00 AM', '6:00 AM', '7:00 AM',
      '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM',
      '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM',
      '10:00 PM', '11:00 PM', '12:00 AM'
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
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [view]);
  return (
    <div>
      <Box
        sx={{
          backgroundImage:
              'linear-gradient(to bottom, #ffffff, #c7dfff, #c7dfff, #ffffff)',
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 650px",
        }}
      >
        <Homeinfo />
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
          tabIndex={-1}
        >
          <Box
            ref={modalRef}
            sx={{
              padding: "1.25rem",
              borderRadius: "0.5rem",
              minWidth: "18.75rem",
              maxWidth: "37.5rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
            tabIndex={0}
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
              />
            )}
            {view === 5 && (
                <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      padding: "1.5rem",
                      borderRadius: "1rem",
                      boxShadow: "0px 12px 32px rgba(0, 0, 0, 0.15)",
                      backgroundColor: "white",
                      maxWidth: "400px",
                      textAlign: "center",
                      background: "linear-gradient(135deg, #f9fafc, #ffffff)",
                    }}
                >
                  <Typography variant="h5" fontWeight={700} color="primary" gutterBottom>
                    🎉 Thank You!
                  </Typography>
                  <Typography variant="body1" sx={{ marginBottom: "1.5rem", color: "text.secondary" }}>
                    Your request has been submitted successfully. We will get in touch with you soon.
                  </Typography>
                  <Button
                      onClick={handleClose}
                      variant="contained"
                      sx={{
                        backgroundColor: "#1a73e8",
                        color: "white",
                        padding: "0.75rem 1.5rem",
                        borderRadius: "0.75rem",
                        fontWeight: 600,
                        textTransform: "none",
                        "&:hover": { backgroundColor: "#1558b3" },
                      }}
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
