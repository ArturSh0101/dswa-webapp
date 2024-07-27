import React, {useState} from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { styled } from '@mui/system';
import RequestDemoForm from './RequestDemoForm';

const Homeinfo = () => {

  return (
    <StyledContainer>
      <StyledParentBox>
        <StyledBox>
          <StyledH1Typography variant="h1">
            Diginnovain
          </StyledH1Typography>
          <StyledH5Typography variant="h5">
            Automate the Extraction, Scraping, and Structuring of Web Data.
          </StyledH5Typography>
          <StyledPTypography variant="body1" paragraph>
            Streamline your workflow by implementing automated systems to effortlessly gather, scrape, and organize data from various websites. With this approach, you can enhance efficiency and accuracy in collecting and structuring valuable information sourced from the web.
          </StyledPTypography>
          <StyledButton variant="outlined">
            Start Now
          </StyledButton>
        </StyledBox>
      </StyledParentBox>
      <TypographyVideo>
        <StyledH2Typography variant="h2">
          Watch Our Video to Discover <StyledSpan>How It Works</StyledSpan>
        </StyledH2Typography>
      </TypographyVideo>
      <StyledVideoParentBox>
        <VideoContainer>
          <video width="auto" height="200px" controls>
            <source src="../../../videos/howWorks.mp4" type="video/mp4" width="auto" />
            Your browser does not support the video tag.
          </video>
        </VideoContainer>
        <StyledH2>Unlock Your English Potential</StyledH2>
        <StyledP>
          Smalltalk2Me is the perfect solution for anyone looking to speak English confidently. With your personal AI English Speaking Coach, you can estimate your English level, identify strengths and weaknesses, and improve your vocabulary and grammar, or receive ChatGPT Feedback.
        </StyledP>
        <StyledPForFeedback>
          Record Your Voice and <SpanForFeedback>Get Instant Feedback</SpanForFeedback>
        </StyledPForFeedback>
      </StyledVideoParentBox>
      <ImgBoxContainer>
        <ImgBox>
          <img src="https://static.tildacdn.net/tild3365-3464-4861-a635-303237336237/01.svg" alt="" />
          <StyledH3>Monitor Your English Level</StyledH3>
          <StyledImgP>Automated Spoken English Level Test evaluates your CEFR level with 95% accuracy. Take it again whenever you like.</StyledImgP>
        </ImgBox>
        <ImgBox>
          <img src="https://static.tildacdn.net/tild3866-3665-4931-a432-386566363765/02.svg" alt="" />
          <StyledH3>Prepare for the IELTS Speaking Test</StyledH3>
          <StyledImgP>The IELTS Speaking Test Simulator instantly provides you with a band score and a detailed report.</StyledImgP>
        </ImgBox>
        <ImgBox>
          <img src="https://static.tildacdn.net/tild3937-6438-4861-b964-613262383661/03.svg" alt="" />
          <StyledH3>Impress in a Job Interview</StyledH3>
          <StyledImgP>Mock-up interviews enable you to practice commonly asked questions and get instant feedback on your performance.</StyledImgP>
        </ImgBox>
        <ImgBox>
          <img src="https://static.tildacdn.net/tild6464-3833-4438-b961-623534623431/Group_365.svg" alt="" />
          <StyledH3>Practice Your Spoken English Every Day</StyledH3>
          <StyledImgP>With Daily Stories and Courses, you can practice every day to break through language barriers.</StyledImgP>
        </ImgBox>
      </ImgBoxContainer>
      <StyledPForFeedback>
        <SpanForFeedback>Benefits</SpanForFeedback> Our Users Receive from <SpanForFeedback>SmallTalk</SpanForFeedback>
        <StyledPTop>Top things from our user survey in Feb 2022</StyledPTop>
      </StyledPForFeedback>
      <BoxStyling>
        <StyledAbout>"I don't have to spend too much money for this daily speaking I have"</StyledAbout>
        <StyledAbout>"It can evaluate my pronunciation and reveal my grammar mistakes and sometimes pronunciation mistakes for my speaking"</StyledAbout>
        <StyledAbout>"The most important benefit from SmallTalk2Me is about the privacy. I can record my voice and don't be afraid of judgment"</StyledAbout>
        <StyledAbout>"The possibility to record my speech and get feedback without the need to arrange appointments is the main benefit I get from SmallTalk"</StyledAbout>
        <StyledAbout>"I can practice my language anywhere by my smartphone"</StyledAbout>
        <StyledAbout>"I get the results within a few minutes. I have used many other apps which take more than two or 3 weeks to analyze our recordings"</StyledAbout>
      </BoxStyling>
    </StyledContainer>
  );
};

const StyledContainer = styled(Container)(({ theme }) => ({
  marginTop: '3.125rem',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
  },
}));

const StyledParentBox = styled(Box)(({ theme }) => ({
  backgroundPosition: 'center',
  width: '100%',
  height:'610px',
  display: 'flex',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
  },
}));

const StyledBox = styled(Box)(({ theme }) => ({
  width: '40%',
  marginLeft: '10%',
  marginTop: '5vw',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: 'black',
  color: '#fff',
  borderRadius: '1.875rem',
  width: '10.3125rem',
  height: '3.4375rem',
  marginTop: '1.875rem',
  fontSize: '16px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontWeight: 600,
  border: '0.1875rem solid black',
  textTransform: 'none',
  [theme.breakpoints.between('md', 'lg')]: {
    margin: '0 auto',
  },
  [theme.breakpoints.down('md')]: {
    margin: '0 auto',
  },
  '&:hover': {
    backgroundColor: '#fff',
    color: 'black',
    border: '0.1875rem solid black',
  },
}));

const StyledH1Typography = styled(Typography)(({ theme }) => ({
  fontSize: '48px',
  fontWeight: 700,
  lineHeight: '58px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledH5Typography = styled(Typography)(({ theme }) => ({
  fontSize: '30px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledPTypography = styled(Typography)(({ theme }) => ({
  fontFamily: 'Ubuntu, Arial, sans-serif',
  marginTop: '1.25rem',
  fontSize: '15px',
  width: '100%',
  color: '#222222b7',
  [theme.breakpoints.between('md', 'lg')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const TypographyVideo = styled(Box)(({ theme }) => ({
  height: '100px',
  [theme.breakpoints.down('md')]: {
    textAlign: 'center',
  },
}));

const StyledH2Typography = styled(Typography)({
  fontSize: '2.75rem',
  fontWeight: 300,
  fontFamily: 'Ubuntu, Arial, sans-serif',
  margin: "0 auto",
  width: "100%",
  textAlign: "center",
  display: "inline-block",
});

const StyledSpan = styled('span')({
  fontSize: '2.75rem',
  fontWeight: 600,
  fontFamily: 'Ubuntu, Arial, sans-serif',
  display: "inline-block",
  height: '60px',
});

const StyledVideoParentBox = styled(Box)({
  marginTop: '0',
  width: '100%',
});

const VideoContainer = styled(Box)(({ theme }) => ({
  height: "316px",
  width: "560px",
  margin: '30px auto',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: 'auto',
  },
}));

const StyledH2 = styled(Typography)({
  textAlign: 'center',
  marginTop: '30px',
  marginBottom: '15px',
  fontSize: "22px",
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontWeight: '600',
});

const StyledP = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  width: '560px',
  height: '96px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontSize: '16px',
  marginLeft: '25%',
  color: '#111',
  marginTop: '15px',
  fontWeight: '300',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    marginLeft: '0',
    textAlign: 'center',
  },
}));

const StyledPForFeedback = styled(Typography)({
  fontFamily: 'Ubuntu, Arial, sans-serif',
  display: 'inline-block',
  width: '100%',
  height: '53px',
  textAlign: 'center',
  fontSize: '44px',
  fontWeight: '50',
  marginTop: '100px',
});

const SpanForFeedback = styled('span')({
  fontFamily: 'Ubuntu, Arial, sans-serif',
  display: 'inline-block',
  fontSize: '44px',
  fontWeight: '600',
});

const ImgBoxContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-evenly',
  width: '100%',
  flexWrap: 'wrap',
  marginTop: '50px',
  gap: '30px',
}));

const ImgBox = styled(Box)(({ theme }) => ({
  width: "20%",
  [theme.breakpoints.down('md')]: {
    width: '100%',
    textAlign: 'center',
  },
}));

const StyledH3 = styled(Typography)(({ theme }) => ({
  fontSize: '22px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  fontWeight: 700,
  textAlign: 'center',
  width: '260px',
  height: '52px',
  marginTop: '5px',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    textAlign: 'center',
  },
}));

const StyledImgP = styled(Typography)(({ theme }) => ({
  width: '260px',
  height: '76px',
  color: "#0a0812",
  fontSize: '16px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  textAlign: 'center',
  marginTop: '20px',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    textAlign: 'center',
  },
}));

const StyledPTop = styled(Typography)({
  fontSize: '22px',
  fontFamily: 'Ubuntu, Arial, sans-serif',
  lineHeight: '26px',
});

const BoxStyling = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  gap: '30px',
  margin: '50px auto',
  width: '90%',
  flexWrap: 'wrap',
  padding: '10px 20px 10px 20px',
  textAlign: 'center',
}));

const StyledAbout = styled(Box)(({ theme }) => ({
  width: '450px',
  marginTop: '50px',
  height: '84px',
  fontFamily: 'Ubuntu, Arial , sans-serif',
  boxShadow: '4px 4px 2px 4px #e1e5fd',
  borderRadius: '12px',
  padding: '10px',
  textAlign: 'center',
}));

export default Homeinfo;
