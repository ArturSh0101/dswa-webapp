"use client";

import React from "react";
import { Typography, Box } from "@mui/material";
import { styled } from "@mui/system";
import Logo from "@/assets/svg/logo";
import Menu from "../../components/features/Menu";
import Footer from "../../components/features/Footer";

interface PageProps {
  id?: string;
  pos?: "right" | "left" | "center";
}

const Page: React.FC<PageProps> = ({ pos, id }) => {
  return (
      <section className="bg-[#F6F9FE]" id={id} style={{ position: "relative" }}>
        <Box
            sx={{
              position: "sticky",
              top: 0,
              left: 0,
              zIndex: 4000,
              width: "100%",
            }}
        >
        </Box>

        <Box
            sx={{
              backgroundImage:
                  "url(https://static.tildacdn.net/tild3432-3066-4263-b862-393361653266/shape_blur_center.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              width: "100%",
              height: "100vh",
            }}
        >
          <Box
              sx={{
                position: "absolute",
                left: "10.28rem",
                width: "47.5rem",
                top: "16.88rem",
              }}
          >
            <Typography>
              <StyledTypography>About</StyledTypography>{" "}
              <StyledH1>us</StyledH1>
            </Typography>
          </Box>
          <Box
              sx={{
                position: "absolute",
                top: "24.25rem",
                left: "10.91rem",
                width: "47.5rem",
              }}
          >
            <StyledH3>What is Diginnovain</StyledH3>
          </Box>
          <Box
              sx={{
                position: "absolute",
                top: "29.88rem",
                left: "10.91rem",
                width: "61rem",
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
          <Box
              sx={{
                position: "absolute",
                top: "46.88rem",
                left: "10.91rem",
                width: "44.56rem",
              }}
          >
            <Typography>
              <StyledH1>Our</StyledH1>
              <StyledTypography>mission</StyledTypography>
            </Typography>
          </Box>
          <Box
              sx={{
                position: "absolute",
                top: "54.25rem",
                left: "10.91rem",
                width: "47.5rem",
              }}
          >
            <StyledH3>By improving language skills, we help people</StyledH3>
          </Box>
          <Box
              sx={{
                position: "absolute",
                top: "59.88rem",
                left: "10.91rem",
                width: "61rem",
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
                position: "absolute",
                top: "76.25rem",
                width: "62.5rem",
                left: "10.91rem",
              }}
          >
            <Typography>
              <StyledH1>Our</StyledH1>
              <StyledTypography>team</StyledTypography>
            </Typography>
          </Box>
          <Box
              sx={{
                position: "absolute",
                top: "85.5rem",
                left: "10.91rem",
                width: "73.5rem",
              }}
          >
            <StyledP>
              We are an EdTech company, founded in 2020, by a product manager, a
              software engineer, and a data scientist from Google and Yandex. We
              have 10+ years of industrial experience in Big Data and Machine
              Learning, software development and reliability management.
            </StyledP>
          </Box>
          <Box
              sx={{
                position: "absolute",
                top: "95.38rem",
                left: "18.41rem",
              }}
          >
            <Typography>
              <StyledTypography>Facts:</StyledTypography>
              <StyledH1> our</StyledH1>{" "}
              <StyledTypography>expertise</StyledTypography>
              <StyledH1> & </StyledH1>{" "}
              <StyledTypography>track record</StyledTypography>
            </Typography>
          </Box>
          <Box
              sx={{
                position: "absolute",
                left: "12.16rem",
                top: "101.63rem",
                display: "flex",
                justifyContent: "space-around",
                flexWrap: "wrap",
                width: "80%",
              }}
          >
            <StyledInfoBox>
              <Logo
                  sx={{
                    display: "inline-block",
                  }}
              />
              <StyledInfo>
                Our language experts are certified specialists, with 5+ years
                experience of ESL teaching and TOEFL/IELTS and Cambridge exams.
              </StyledInfo>
            </StyledInfoBox>
            <StyledInfoBox>
              <Logo
                  sx={{
                    display: "inline-block",
                  }}
              />
              <StyledInfo>
                We train our AI models on thousands of hours of speech samples,
                including multiple accents.
              </StyledInfo>
            </StyledInfoBox>
            <StyledInfoBox>
              <Logo
                  sx={{
                    display: "inline-block",
                  }}
              />
              <StyledInfo>
                In 2021, we graduated from the top-rated B2B US accelerator, The
                Alchemist.
              </StyledInfo>
            </StyledInfoBox>
            <StyledInfoBox>
              <Logo
                  sx={{
                    display: "inline-block",
                  }}
              />
              <StyledInfo>
                We are supported by Google, Amazon for Startups and the NVIDIA
                Inception program.
              </StyledInfo>
            </StyledInfoBox>
            <StyledInfoBox>
              <Logo
                  sx={{
                    display: "inline-block",
                  }}
              />
              <StyledInfo>
                Based on our tests, after just 2.5 months of regular practice, our
                users significantly level up their speaking skills.
              </StyledInfo>
            </StyledInfoBox>
            <StyledInfoBox>
              <Logo
                  sx={{
                    display: "inline-block",
                  }}
              />
              <StyledInfo>
                From its launch, SmallTalk2Me helped more than 100 000 people
                worldwide to improve English
              </StyledInfo>
            </StyledInfoBox>
          </Box>
          <Box
              sx={{
                position: "absolute",
                backgroundColor: "#eff3fc",
                height: "37.5rem",
                top: "131.25rem",
                width: "100%",
              }}
          >
            <StyledH1
                sx={{
                  lineHeight: "4.06rem",
                  marginTop: "15.63rem",
                  marginLeft: "42%",
                }}
            >
              Let's talk!
            </StyledH1>
            <Box
                sx={{
                  marginTop: "3.13rem",
                  marginLeft: "38%",
                }}
            >
              <StyledH3>For media requestes:</StyledH3>
              <StyledTalkTypography>mail</StyledTalkTypography>
            </Box>
            <Box
                sx={{
                  marginTop: "3.13rem",
                  marginLeft: "40%",
                }}
            >
              <StyledH3>Investor relations: </StyledH3>
              <StyledTalkTypography>mail</StyledTalkTypography>
            </Box>
            <Box
                sx={{
                  marginTop: "12.5rem",
                  lineHeight: "center",
                }}
            >
              <StyledTypography sx={{ marginLeft: "40%" }}>
                Trusted by
              </StyledTypography>
              <Box
                  sx={{
                    width: "90%",
                    display: "flex",
                    justifyContent: "flex-start",
                    gap: "5%",
                    marginTop: "3.13rem",
                    marginLeft: "10%",
                  }}
              >
                <img
                    src="https://static.tildacdn.net/tild3864-6563-4163-a539-383166353161/alchemist.svg"
                    style={{ width: "22.31rem", height: "5.58rem" }}
                />
                <img
                    src="https://static.tildacdn.net/tild6536-3834-4734-a462-363333373739/LANGUAGE_LEARNING_BA.svg"
                    style={{ width: "7.5rem", height: "7.5rem" }}
                />
                <img
                    src="https://static.tildacdn.net/tild3131-6233-4363-a235-666662613363/nvidia.svg"
                    alt=""
                    style={{ width: "21.25rem", height: "6.63rem" }}
                />
                <img
                    src="https://optim.tildacdn.net/tild3463-3534-4363-b936-636461373637/-/resize/88x/-/format/webp/Plain_Finali.png"
                    alt=""
                    style={{ width: "4.63rem", height: "7.44rem" }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
        <Box
            sx={{
              position: "absolute",
              top: "200rem",
              width: "100%",
            }}
        >
          <Footer />
        </Box>
      </section>
  );
};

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

const StyledInfoBox = styled(Typography)({
  width: "45%",
  marginTop: "2.5rem",
});

const StyledTalkTypography = styled(Typography)({
  lineHeight: "2.44rem",
  fontSize: "1.56rem",
  fontWeight: 300,
  display: "inline-block",
});

export default Page;
