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
              {
                src: "./videos/subtitles_en.vtt",
                kind: "subtitles",
                srcLang: "en",
                label: "English",
              },
              {
                src: "./videos/subtitles_es.vtt",
                kind: "subtitles",
                srcLang: "es",
                label: "Spanish",
              },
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
          Maximize Your Business Potential with Cutting-Edge Web Data Scraping
          Product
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
            fontFamily: "Ubuntu, Arial, sans-serif",
          }}
        >
          Unlock the potential of your data with advanced web scraping tools
          that efficiently gather and analyze information from various online
          sources, providing valuable insights and summaries for informed
          decision-making.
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
            Diginnovain
          </Box>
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
            width: "100%",
          }}
        >
          <img
            src="/images/product.png"
            alt="product"
            style={{ width: "80%" , margin:'0 auto'}}
          />
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <StyleTypography>Simplified Data Access</StyleTypography>
          <StyledTypography>
            Say goodbye to the complexities of traditional data extraction
            methods. With Diginnovain, accessing and using web data is
            straightforward and hassle-free.
          </StyledTypography>
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <StyleTypography>Strategic Advantage</StyleTypography>
          <StyledTypography>
            Our tool enables you to leverage the full potential of web data,
            providing you with insights that can inform your strategic decisions
            and give you a competitive edge in the market.
          </StyledTypography>
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <StyleTypography>Time and Cost Efficiency</StyleTypography>
          <StyledTypography>
            By automating the data extraction and structuring process, our
            product saves you time and reduces the costs associated with manual
            data handling.
          </StyledTypography>
        </Box>
        <Box
          sx={{
            width: { md: "100%", lg: "20%" },
            textAlign: { md: "center", lg: "left" },
          }}
        >
          <StyleTypography>Scalability</StyleTypography>
          <StyledTypography>
            Whether you're a small business or a large enterprise, our solution
            scales to meet your data needs, allowing you to handle large volumes
            of information with ease.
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
          marginTop: "7rem",
        }}
      >
        <StyledBox>
          Problem: Inaccurate or Incomplete Data
          <br />
          Diginnovain Solution: Our AI-driven algorithms ensure the highest
          level of data accuracy. We automatically clean and validate the data
          during extraction, delivering reliable, ready-to-use information
          without the need for manual intervention.
        </StyledBox>
        <StyledBox>
          Problem: Inability to Handle Complex Websites
          <br />
          Diginnovain Solution: Our advanced scraping technology is designed to
          handle dynamic content seamlessly. We ensure that all relevant data is
          captured accurately, even from modern, interactive websites that load
          content asynchronously.
        </StyledBox>
        <StyledBox>
          Problem: Complex and Time-Consuming
          <br />
          Diginnovain Solution: We've simplified the setup process with an
          intuitive, user-friendly interface that allows anyone to configure and
          start scraping quickly, without needing deep technical expertise.
        </StyledBox>
        <StyledBox>
          Problem: Limited Flexibility and Customization
          <br />
          Diginnovain Solution: Our platform offers extensive customization
          capabilities, allowing you to tailor every aspect of the scraping
          process, from targeting specific data types to choosing how the data
          is structured and delivered.
        </StyledBox>
        <StyledBox>
          Problem: Performance Issues at Scale
          <br />
          Diginnovain Solution: Our solutions are built to scale with your
          needs, efficiently handling large-scale data extraction without
          compromising on speed or performance, ensuring smooth operations no
          matter the volume.
        </StyledBox>
        <StyledBox>
          Problem: Poor Customer Support
          <br />
          Diginnovain Solution: Our dedicated support team is always available
          to provide prompt and knowledgeable assistance. We ensure that any
          issues you encounter are resolved quickly, helping you maintain
          uninterrupted data flow.
        </StyledBox>
      </Box>
    </Container>
  );
};

const StyledBox = styled(Box)({
  width: "29rem",
  marginTop: "3.125rem",
  height: "12.5rem",
  paddingTop:'2rem',
  boxShadow: "0.25rem 0.25rem 0.125rem 0.25rem #e1e5fd",
  borderRadius: "0.75rem",
  padding: "0.625rem",
  textAlign: "center",
  margin:'3rem auto'
});

const StyledTypography = styled(Typography)({
  width: "16.25rem",
  height: "4.75rem",
  color: "#0a0812",
  fontSize: "1rem",
  textAlign: "center",
  marginTop: "1.25rem",
});

const StyleTypography = styled(Typography)({
  fontSize: "1.375rem",
  fontWeight: 700,
  textAlign: "center",
  width: "16.25rem",
  height: "3.25rem",
  marginTop: "1.5rem",
});

export default Homeinfo;
