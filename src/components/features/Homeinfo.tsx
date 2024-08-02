import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';

const Homeinfo = () => {
  return (
    <Container sx={{ marginTop: '3.125rem', fontFamily: 'Ubuntu, Arial, sans-serif', width: { md: '100%' } }}>
      <Box sx={{ backgroundPosition: 'center', width: '100%', height: '610px', display: 'flex' }}>
        <Box
          sx={{
            width: { md: '100%', lg: '40%' },
            marginLeft: { md: '0', lg: '10%' },
            marginTop: '5vw',
            textAlign: { md: 'center', lg: 'left' },
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: '58px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              textAlign: { md: 'center', lg: 'left' },
            }}
          >
            Diginnovain
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontSize: '30px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              textAlign: { md: 'center', lg: 'left' },
            }}
          >
            Automate the Extraction, Scraping, and Structuring of Web Data.
          </Typography>
          <Typography
            variant="body1"
            paragraph
            sx={{
              fontFamily: 'Ubuntu, Arial, sans-serif',
              marginTop: '1.25rem',
              fontSize: '15px',
              width: '100%',
              color: '#222222b7',
              textAlign: { md: 'center', lg: 'left' },
            }}
          >
            Streamline your workflow by implementing automated systems to effortlessly gather, scrape, and organize data
            from various websites. With this approach, you can enhance efficiency and accuracy in collecting and
            structuring valuable information sourced from the web.
          </Typography>
          <Button
            variant="outlined"
            sx={{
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
              margin: { md: '0 auto', lg: '0' },
              '&:hover': {
                backgroundColor: '#fff',
                color: 'black',
                border: '0.1875rem solid black',
              },
            }}
          >
            Start Now
          </Button>
        </Box>
      </Box>
      <Box sx={{ height: '100px', textAlign: { md: 'center' } }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: '2.75rem',
            fontWeight: 300,
            fontFamily: 'Ubuntu, Arial, sans-serif',
            margin: '0 auto',
            width: '100%',
            textAlign: 'center',
            display: 'inline-block',
          }}
        >
          Watch Our Video to Discover <Box component="span" sx={{ fontWeight: 600 }}>How It Works</Box>
        </Typography>
      </Box>
      <Box sx={{ marginTop: '0', width: '100%' }}>
      <Box
  sx={{
    height: {
      xs: '316px',  // For extra small screens and up
      md: 'auto', // For medium screens and up
    },
    width: {
      xs: '100%',  // For extra small screens and up
      md: '560px',
    },
    margin: '30px auto',

  }}
>
          <video controls>
            <source src="./videos/intro.mp4" />
          </video>
        </Box>
        <Typography sx={{ textAlign: 'center', marginTop: '30px', marginBottom: '15px', fontSize: '22px', fontFamily: 'Ubuntu, Arial, sans-serif', fontWeight: 600 }}>
          Unlock Your English Potential
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
            width: '560px',
            height: '96px',
            fontFamily: 'Ubuntu, Arial, sans-serif',
            fontSize: '16px',
            marginLeft: { md: '0', lg: '25%' },
            color: '#111',
            marginTop: '15px',
            fontWeight: 300,
          }}
        >
          Smalltalk2Me is the perfect solution for anyone looking to speak English confidently. With your personal AI
          English Speaking Coach, you can estimate your English level, identify strengths and weaknesses, and improve
          your vocabulary and grammar, or receive ChatGPT Feedback.
        </Typography>
        <Typography
          sx={{
            fontFamily: 'Ubuntu, Arial, sans-serif',
            display: 'inline-block',
            width: '100%',
            height: '53px',
            textAlign: 'center',
            fontSize: '44px',
            fontWeight: 50,
            marginTop: '100px',
          }}
        >
          <Box component="span" sx={{ fontWeight: 600 }}>
            Benefits
          </Box>{' '}
          Our Users Receive from{' '}
          <Box component="span" sx={{ fontWeight: 600 }}>
            SmallTalk
          </Box>
          <Typography sx={{ fontSize: '22px', fontFamily: 'Ubuntu, Arial, sans-serif', lineHeight: '26px' }}>
            Top things from our user survey in Feb 2022
          </Typography>
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-evenly',
          width: '100%',
          flexWrap: 'wrap',
          marginTop: '50px',
          gap: '30px',
        }}
      >
        <Box sx={{ width: { md: '100%', lg: '20%' }, textAlign: { md: 'center', lg: 'left' } }}>
          <img src="https://static.tildacdn.net/tild3365-3464-4861-a635-303237336237/01.svg" alt="" />
          <Typography
            sx={{
              fontSize: '22px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              fontWeight: 700,
              textAlign: 'center',
              width: '260px',
              height: '52px',
              marginTop: '5px',
            }}
          >
            Monitor Your English Level
          </Typography>
          <Typography
            sx={{
              width: '260px',
              height: '76px',
              color: '#0a0812',
              fontSize: '16px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              textAlign: 'center',
              marginTop: '20px',
            }}
          >
            Automated Spoken English Level Test evaluates your CEFR level with 95% accuracy. Take it again whenever you
            like.
          </Typography>
        </Box>
        <Box sx={{ width: { md: '100%', lg: '20%' }, textAlign: { md: 'center', lg: 'left' } }}>
          <img src="https://static.tildacdn.net/tild3866-3665-4931-a432-386566363765/02.svg" alt="" />
          <Typography
            sx={{
              fontSize: '22px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              fontWeight: 700,
              textAlign: 'center',
              width: '260px',
              height: '52px',
              marginTop: '5px',
            }}
          >
            Prepare for the IELTS Speaking Test
          </Typography>
          <Typography
            sx={{
              width: '260px',
              height: '76px',
              color: '#0a0812',
              fontSize: '16px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              textAlign: 'center',
              marginTop: '20px',
            }}
          >
            The IELTS Speaking Test Simulator instantly provides you with a band score and a detailed report.
          </Typography>
        </Box>
        <Box sx={{ width: { md: '100%', lg: '20%' }, textAlign: { md: 'center', lg: 'left' } }}>
          <img src="https://static.tildacdn.net/tild3937-6438-4861-b964-613262383661/03.svg" alt="" />
          <Typography
            sx={{
              fontSize: '22px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              fontWeight: 700,
              textAlign: 'center',
              width: '260px',
              height: '52px',
              marginTop: '5px',
            }}
          >
            Impress in a Job Interview
          </Typography>
          <Typography
            sx={{
              width: '260px',
              height: '76px',
              color: '#0a0812',
              fontSize: '16px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              textAlign: 'center',
              marginTop: '20px',
            }}
          >
            Mock-up interviews enable you to practice commonly asked questions and get instant feedback on your
            performance.
          </Typography>
        </Box>
        <Box sx={{ width: { md: '100%', lg: '20%' }, textAlign: { md: 'center', lg: 'left' } }}>
          <img src="https://static.tildacdn.net/tild6464-3833-4438-b961-623534623431/Group_365.svg" alt="" />
          <Typography
            sx={{
              fontSize: '22px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              fontWeight: 700,
              textAlign: 'center',
              width: '260px',
              height: '52px',
              marginTop: '5px',
            }}
          >
            Practice Your Spoken English Every Day
          </Typography>
          <Typography
            sx={{
              width: '260px',
              height: '76px',
              color: '#0a0812',
              fontSize: '16px',
              fontFamily: 'Ubuntu, Arial, sans-serif',
              textAlign: 'center',
              marginTop: '20px',
            }}
          >
            With Daily Stories and Courses, you can practice every day to break through language barriers.
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          margin: '50px auto',
          width: '90%',
          flexWrap: 'wrap',
          padding: '10px 20px 10px 20px',
          textAlign: 'center',
        }}
      >
        <Box
          sx={{
            width: '450px',
            marginTop: '50px',
            height: '84px',
            fontFamily: 'Ubuntu, Arial , sans-serif',
            boxShadow: '4px 4px 2px 4px #e1e5fd',
            borderRadius: '12px',
            padding: '10px',
            textAlign: 'center',
          }}
        >
          "I don't have to spend too much money for this daily speaking I have"
        </Box>
        <Box
          sx={{
            width: '450px',
            marginTop: '50px',
            height: '84px',
            fontFamily: 'Ubuntu, Arial , sans-serif',
            boxShadow: '4px 4px 2px 4px #e1e5fd',
            borderRadius: '12px',
            padding: '10px',
            textAlign: 'center',
          }}
        >
          "It can evaluate my pronunciation and reveal my grammar mistakes and sometimes pronunciation mistakes for my speaking"
        </Box>
        <Box
          sx={{
            width: '450px',
            marginTop: '50px',
            height: '84px',
            fontFamily: 'Ubuntu, Arial , sans-serif',
            boxShadow: '4px 4px 2px 4px #e1e5fd',
            borderRadius: '12px',
            padding: '10px',
            textAlign: 'center',
          }}
        >
          "The most important benefit from SmallTalk2Me is about the privacy. I can record my voice and don't be afraid of judgment"
        </Box>
        <Box
          sx={{
            width: '450px',
            marginTop: '50px',
            height: '84px',
            fontFamily: 'Ubuntu, Arial , sans-serif',
            boxShadow: '4px 4px 2px 4px #e1e5fd',
            borderRadius: '12px',
            padding: '10px',
            textAlign: 'center',
          }}
        >
          "The possibility to record my speech and get feedback without the need to arrange appointments is the main benefit I get from SmallTalk"
        </Box>
        <Box
          sx={{
            width: '450px',
            marginTop: '50px',
            height: '84px',
            fontFamily: 'Ubuntu, Arial , sans-serif',
            boxShadow: '4px 4px 2px 4px #e1e5fd',
            borderRadius: '12px',
            padding: '10px',
            textAlign: 'center',
          }}
        >
          "I can practice my language anywhere by my smartphone"
        </Box>
        <Box
          sx={{
            width: '450px',
            marginTop: '50px',
            height: '84px',
            fontFamily: 'Ubuntu, Arial , sans-serif',
            boxShadow: '4px 4px 2px 4px #e1e5fd',
            borderRadius: '12px',
            padding: '10px',
            textAlign: 'center',
          }}
        >
          "I get the results within a few minutes. I have used many other apps which take more than two or 3 weeks to analyze our recordings"
        </Box>
      </Box>
    </Container>
  );
};

export default Homeinfo;
