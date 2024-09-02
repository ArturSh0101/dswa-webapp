"use client"

import React, { useEffect, useRef, useState } from 'react';
import { Typography, Box, Grid, Container, Button } from "@mui/material";
import { styled } from "@mui/system";
import Logo from "@/assets/svg/logo";
import Menu from "../../components/features/Menu";
import Footer from "@/components/features/Footer";
import Chat from '@/components/features/Chat'; 
import {Openchat} from '@/components/features/Openchat'; 
import RequestDemoForm from '@/components/features/RequestDemoForm';
import RenderTimeOptions from '@/components/features/RenderTimeOptions'; 
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

interface AboutUsInterface {
  pos?: string;
  id: any;
}

const AboutUs: React.FC<AboutUsInterface> = ({ pos, id }) => {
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
      '1:00 AM','2:00 AM','3:00 AM','4:00 AM','5:00 AM','6:00 AM','7:00 AM',
      '8:00 AM','9:00 AM','10:00 AM', '11:00 AM','12:00 PM', '1:00 PM', '2:00 PM',
      '3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM', 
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

    if (view !== 0) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [view]);


  return (
    <section id={id} style={{ position: "relative", backgroundColor: "#F6F9FE" }}>
      <Menu
        funOpen={() => {
          throw new Error("Function not implemented.");
        }}
      />

      {/* First Section with Background Image */}
      <Box
        sx={{
          backgroundImage:
            "url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          mb: 6,
        }}
      >
        <Container>
          <Box
            sx={{
              textAlign: { xs: "center", md: "left" },
              mb: 4,
            }}
          >
            <StyledTypography>About</StyledTypography>
            <StyledH1>us</StyledH1>
          </Box>
          <Box
            sx={{
              mb: 4,
            }}
          >
            <StyledH3>What is Diginnovain</StyledH3>
          </Box>
          <Box
            sx={{
              mb: 6,
            }}
          >
            <StyledP>
              SmallTalk2Me is an AI-powered speaking assistant that helps you
              practice English speaking on the go and improve your communication
              skills by recording and AI-analyzing your speech – without a teacher
              or a speaking partner. It also makes accurate and almost instant
              English-level assessment, which allows businesses to automate
              respective tasks.
            </StyledP>
          </Box>
        </Container>
      </Box>

      {/* Middle Section without Background Image */}
      <Box sx={{ mb: 6 }}>
        <Container>
          <Box
            sx={{
              textAlign: { xs: "center", md: "left" },
              mb: 4,
            }}
          >
            <StyledH1>Our</StyledH1>
            <StyledTypography>mission</StyledTypography>
          </Box>
          <Box
            sx={{
              mb: 6,
            }}
          >
            <StyledH3>By improving language skills, we help people</StyledH3>
          </Box>
          <Box
            sx={{
              mb: 8,
            }}
          >
            <StyledP>
              Although English-speaking skills are a necessity nowadays, learning
              a language is not easy for everyone. As non-native speakers, we have
              struggled for many years to reach a sufficient level of speaking
              confidence. This is how we started SmallTalk2Me - with the belief in
              mind that there is a way to create a learning experience that would
              be accessible anytime and would bring notable results within just a
              couple of months.
            </StyledP>
          </Box>
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
            }}
          >
            <StyledTypography>Facts:</StyledTypography>
            <StyledH1> our</StyledH1>
            <StyledTypography>expertise</StyledTypography>
            <StyledH1> & </StyledH1>
            <StyledTypography>track record</StyledTypography>
          </Box>
          <Grid container spacing={4}>
            {[
              "Our language experts are certified specialists, with 5+ years experience of ESL teaching and TOEFL/IELTS and Cambridge exams.",
              "We train our AI models on thousands of hours of speech samples, including multiple accents.",
              "In 2021, we graduated from the top-rated B2B US accelerator, The Alchemist.",
              "We are supported by Google, Amazon for Startups and the NVIDIA Inception program.",
              "Based on our tests, after just 2.5 months of regular practice, our users significantly level up their speaking skills.",
              "From its launch, SmallTalk2Me helped more than 100 000 people worldwide to improve English.",
            ].map((text, index) => (
              <Grid item xs={12} md={6} key={index}>
                <StyledInfoBox>
                  <Logo sx={{ display: "inline-block", mb: 2 }} />
                  <StyledInfo>{text}</StyledInfo>
                </StyledInfoBox>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Penultimate Section with Background Image */}
      <Box
        sx={{
          backgroundImage:
            "url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          py: 10,
          textAlign: "center",
          mb: 6,
        }}
      >
        <Container>
          <StyledH1>Let's talk!</StyledH1>
          <Box sx={{ mt: 6 }}>
            <StyledH3>For media requests:</StyledH3>
            <StyledTalkTypography>mail</StyledTalkTypography>
          </Box>
          <Box sx={{ mt: 6 }}>
            <StyledH3>Investor relations: </StyledH3>
            <StyledTalkTypography>mail</StyledTalkTypography>
          </Box>
        </Container>
      </Box>

      {/* Trusted By Section without Background Image */}
      <Box sx={{ py: 10, textAlign: "center", mb: 6 }}>
        <Container>
          <StyledTypography>Trusted by</StyledTypography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 4,
              flexWrap: "wrap",
              mt: 4,
            }}
          >
            {[
              "https://static.tildacdn.net/tild3864-6563-4163-a539-383166353161/alchemist.svg",
              "https://static.tildacdn.net/tild6536-3834-4734-a462-363333373739/LANGUAGE_LEARNING_BA.svg",
              "https://static.tildacdn.net/tild3131-6233-4363-a235-666662613363/nvidia.svg",
              "https://optim.tildacdn.net/tild3463-3534-4363-b936-636461373637/-/resize/88x/-/format/webp/Plain_Finali.png",
            ].map((src, index) => (
              <img
                key={index}
                src={src}
                alt=""
                style={{
                  width: index === 1 ? "7.5rem" : "auto",
                  height: "auto",
                  maxWidth: "100%",
                }}
              />
            ))}
          </Box>
        </Container>
      </Box>
      <Footer />
      <Chat onClick={handleChatOpen} />

      {view !== 0 && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1300,
          }}
        >
          <Box
            ref={modalRef}
            sx={{
              padding: '1.25rem',
              borderRadius: '0.5rem',
              minWidth: '18.75rem',
              maxWidth: '37.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {view === 1 && <Openchat />}
            {view === 2 && (
              <Box
                sx={{
                  padding: '1.25rem',
                  borderRadius: '0.5rem',
                  boxShadow: '0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)',
                  minWidth: '18.75rem',
                  maxWidth: '37.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  backgroundColor:'white'
                }}
              >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateCalendar onChange={handleDateClick} />
                </LocalizationProvider>
              </Box>
            )}
            {view === 3 && <RenderTimeOptions setView={setView} handleTimeClick={handleTimeClick} hours={hours} />}
            {view === 4 && <RequestDemoForm date={selectedDate!} setView={setView} onSendClick={handleSendClick} />}
            {view === 5 && (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '1.25rem',
                  borderRadius: '0.5rem',
                  boxShadow: '0rem 0.25rem 0.75rem rgba(0, 0, 0, 0.1)',
                   backgroundColor:'white'
                }}
              >
                <Typography variant="h5">Thank you!</Typography>
                <Typography variant="body1" sx={{ marginBottom: '1.25rem' }}>
                  Your request has been submitted successfully. We will contact you soon.
                </Typography>
                <Button onClick={() => setView(0)} variant="contained" color="primary">
                  Close
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      )}
    </section>
  );
};

// Styled components remain the same
const StyledTypography = styled(Typography)({
  fontWeight: 700,
  lineHeight: "4.19rem",
  fontSize: "3rem",
  display: "inline-block",
  marginRight: "0.75rem",
  marginLeft: "0.63rem",
});

const StyledH3 = styled(Typography)({
  lineHeight: "2.44rem",
  fontSize: "1.56rem",
  fontWeight: 700,
  display: "inline-block",
});

const StyledP = styled(Typography)({
  lineHeight: "1.94rem",
  fontSize: "1.38rem",
  fontWeight: 20,
  borderColor: "transparent",
  color: "#333",
});

const StyledH1 = styled(Typography)({
  fontWeight: 200,
  fontSize: "3rem",
  display: "inline-block",
});

const StyledInfo = styled(Typography)({
  lineHeight: "1.38rem",
  display: "inline-block",
});

const StyledInfoBox = styled(Box)({
  width: "100%",
  marginTop: "2.5rem",
});

const StyledTalkTypography = styled(Typography)({
  lineHeight: "2.44rem",
  fontSize: "1.56rem",
  fontWeight: 300,
  display: "inline-block",
});

export default AboutUs;
