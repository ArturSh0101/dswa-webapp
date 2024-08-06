import React from "react";
import { Container, Typography, Button, Box } from "@mui/material";
import { styled } from "@mui/system";
import Video from "./Video";  

const Homeinfo = () => {
  return (
    <Container sx={{ marginTop: "3.125rem", width: { md: "100%" } }}>
      <Box
        sx={{
          backgroundPosition: "center",
          width: "100%",
          height: "38.125rem",
          display: "flex",
        }}
      >
        <Box
          sx={{
            width: { md: "100%", lg: "40%" },
            marginLeft: { md: "0", lg: "10%" },
            marginTop: "5vw",
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: "3rem",
              fontWeight: 700,
              lineHeight: "3.625rem",
              textAlign: { md: "center", lg: "left" },
            }}
          >
            Diginnovain
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontSize: "1.875rem",
              textAlign: { md: "center", lg: "left" },
            }}
          >
            Automate the Extraction, Scraping, and Structuring of Web Data.
          </Typography>
          <Typography
            variant="body1"
            paragraph
            sx={{
              marginTop: "1.25rem",
              fontSize: "0.9375rem",
              width: "100%",
              color: "#222222b7",
              textAlign: { md: "center", lg: "left" },
            }}
          >
            Streamline your workflow by implementing automated systems to
            effortlessly gather, scrape, and organize data from various
            websites. With this approach, you can enhance efficiency and
            accuracy in collecting and structuring valuable information sourced
            from the web.
          </Typography>
          <Button
            variant="outlined"
            sx={{
              backgroundColor: "black",
              color: "#fff",
              borderRadius: "1.875rem",
              width: "10.3125rem",
              height: "3.4375rem",
              marginTop: "1.875rem",
              fontSize: "1rem",
              fontWeight: 600,
              border: "0.1875rem solid black",
              textTransform: "none",
              margin: { md: "0 auto", lg: "0" },
              "&:hover": {
                backgroundColor: "#fff",
                color: "black",
                border: "0.1875rem solid black",
              },
            }}
          >
            Start Now
          </Button>
        </Box>
      </Box>
      <Box sx={{ height: "6.25rem", textAlign: { md: "center" } }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: "2.75rem",
            fontWeight: 300,
            margin: "0 auto",
            width: "100%",
            textAlign: "center",
            display: "inline-block",
          }}
        >
          Watch Our Video to Discover{" "}
          <Box component="span" sx={{ fontWeight: 600 }}>
            How It Works
          </Box>
        </Typography>
      </Box>
      <Box sx={{ marginTop: "0", width: "100%" }}>
        <Box
          sx={{
            height: {
              xs: "auto",
              md: "auto",
            },
            width: {
              xs: "100%",
              md: "60rem", 
            },
            maxWidth: "90rem",
            margin: "1.875rem auto",
          }}
        >
          <Video 
            src="./videos/intro.mp4" 
            width="100%" 
            height="auto" 
            subtitles={[
              { src: "./videos/subtitles_en.vtt", kind: "subtitles", srcLang: "en", label: "English" },
              { src: "./videos/subtitles_es.vtt", kind: "subtitles", srcLang: "es", label: "Spanish" }
            ]}
          />
        </Box>
        <Typography
          sx={{
            textAlign: "center",
            marginTop: "5rem",
            marginBottom: "0.9375rem",
            fontSize: "1.375rem",
            fontWeight: 600,
          }}
        >
          Unlock Your English Potential
        </Typography>
        <Typography
          sx={{
            textAlign: "center",
            width: "35rem",
            height: "6rem",
            fontSize: "1rem",
            marginLeft: { md: "0", lg: "25%" },
            color: "#111",
            marginTop: "0.9375rem",
            fontWeight: 300,
          }}
        >
          Smalltalk2Me is the perfect solution for anyone looking to speak
          English confidently. With your personal AI English Speaking Coach, you
          can estimate your English level, identify strengths and weaknesses,
          and improve your vocabulary and grammar, or receive ChatGPT Feedback.
        </Typography>
        <Typography
          sx={{
            display: "inline-block",
            width: "100%",
            height: "3.3125rem",
            textAlign: "center",
            fontSize: "2.75rem",
            fontWeight: 50,
            marginTop: "6.25rem",
          }}
        >
          <Box component="span" sx={{ fontWeight: 600 }}>
            Benefits
          </Box>{" "}
          Our Users Receive from{" "}
          <Box component="span" sx={{ fontWeight: 600 }}>
            SmallTalk
          </Box>
          <Typography sx={{ fontSize: "1.375rem", lineHeight: "1.625rem" }}>
            Top things from our user survey in Feb 2022
          </Typography>
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-evenly",
          width: "100%",
          flexWrap: "wrap",
          marginTop: "3.125rem",
          gap: "1.875rem",
        }}
      >
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <img
            src="https://static.tildacdn.net/tild3365-3464-4861-a635-303237336237/01.svg"
            alt=""
          />
          <StyleTypography>
            Monitor Your English Level
          </StyleTypography>
          <StyledTypography>
            Automated Spoken English Level Test evaluates your CEFR level with
            95% accuracy. Take it again whenever you like.
          </StyledTypography>
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <img
            src="https://static.tildacdn.net/tild3866-3665-4931-a432-386566363765/02.svg"
            alt=""
          />
          <StyleTypography>
            Prepare for the IELTS Speaking Test
          </StyleTypography>
          <StyledTypography>
            The IELTS Speaking Test Simulator instantly provides you with a band
            score and a detailed report.
          </StyledTypography>
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <img
            src="https://static.tildacdn.net/tild3937-6438-4861-b964-613262383661/03.svg"
            alt=""
          />
          <StyleTypography>
            Impress in a Job Interview
          </StyleTypography>
          <StyledTypography>
            Mock-up interviews enable you to practice commonly asked questions
            and get instant feedback on your performance.
          </StyledTypography>
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <img
            src="https://static.tildacdn.net/tild6464-3833-4438-b961-623534623431/Group_365.svg"
            alt=""
          />
          <StyleTypography>
            Practice Your Spoken English Every Day
          </StyleTypography>
          <StyledTypography>
            With Daily Stories and Courses, you can practice every day to break
            through language barriers.
          </StyledTypography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "1.875rem",
          margin: "3.125rem auto",
          width: "90%",
          flexWrap: "wrap",
          padding: "0.625rem 1.25rem",
          textAlign: "center",
        }}
      >
        <StyledBox>
          "I don't have to spend too much money for this daily speaking I have"
        </StyledBox>
        <StyledBox>
          "It can evaluate my pronunciation and reveal my grammar mistakes and
          sometimes pronunciation mistakes for my speaking"
        </StyledBox>
        <StyledBox>
          "The most important benefit from SmallTalk2Me is about the privacy. I
          can record my voice and don't be afraid of judgment"
        </StyledBox>
        <StyledBox>
          "The possibility to record my speech and get feedback without the need
          to arrange appointments is the main benefit I get from SmallTalk"
        </StyledBox>
        <StyledBox>
          "I can practice my language anywhere by my smartphone"
        </StyledBox>
        <StyledBox>
          "I get the results within a few minutes. I have used many other apps
          which take more than two or 3 weeks to analyze our recordings"
        </StyledBox>
        </Box>
    </Container>
  );
};


const StyledBox = styled(Box)({
  width: "28.125rem",
  marginTop: "3.125rem",
  height: "5.25rem",
  boxShadow: "0.25rem 0.25rem 0.125rem 0.25rem #e1e5fd",
  borderRadius: "0.75rem",
  padding: "0.625rem",
  textAlign: "center",
})

const StyledTypography = styled(Typography)({
  width: "16.25rem",
  height: "4.75rem",
  color: "#0a0812",
  fontSize: "1rem",
  textAlign: "center",
  marginTop: "1.25rem",
})

const StyleTypography = styled(Typography)({
  fontSize: "1.375rem",
  fontWeight: 700,
  textAlign: "center",
  width: "16.25rem",
  height: "3.25rem",
  marginTop: "0.3125rem",
})

export default Homeinfo;
