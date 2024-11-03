"use client";

import React from "react";
import { Box, Button, Typography, Container, Grid } from "@mui/material";
import {styled} from "@mui/system";
import {ArrowsDownFadeAnimation} from "@/components/shared/ArrowsDownFadeAnimation";

interface Props {
    id: string;
}

const Product: React.FC<Props> = ({ id }) => {

    return (
        <section id={id}>
            <Box sx={{backgroundColor: "#1b1f2e", color: "white", fontFamily: "Ubuntu, Arial, sans-serif", py: 8}}>

                <Container
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", md: "row"},
                        alignItems: {xs: "center", md: "flex-start"},
                        gap: 4,
                        mb: 8,
                    }}
                >
                    <Box sx={{flex: 1}}>
                        <Typography variant="h2"
                                    sx={{fontWeight: 700, fontSize: {xs: "2.5rem", md: "4rem"}, lineHeight: 1.1}}>
                            English Testing faster, easier and bias-free
                        </Typography>
                    </Box>
                    <Box sx={{flex: 1}}>
                        <Typography variant="body1" sx={{fontSize: "1.5rem", mb: 2}}>
                            Simplify{" "}
                            <Typography component="span" sx={{backgroundColor: "#9d3df9", px: 1, borderRadius: 1}}>
                                spoken and written
                            </Typography>{" "}
                            English proficiency assessment test for your company
                        </Typography>
                        <Box sx={{display: "flex", gap: 2, mt: 4}}>
                            <Button
                                variant="contained"
                                sx={{
                                    backgroundColor: "white",
                                    color: "black",
                                    fontWeight: 600,
                                    px: 4,
                                    py: 1.5,
                                    "&:hover": {backgroundColor: "#9d3df9", color: "white"},
                                }}
                            >
                                Get Free Trial
                            </Button>
                            <Button
                                variant="outlined"
                                sx={{
                                    color: "white",
                                    borderColor: "white",
                                    fontWeight: 600,
                                    px: 4,
                                    py: 1.5,
                                    "&:hover": {backgroundColor: "#9d3df9", borderColor: "#9d3df9"},
                                }}
                            >
                                Contact Sales
                            </Button>
                        </Box>
                    </Box>
                </Container>

                <Box
                    display={'flex'}
                    justifyContent={'center'}
                    sx={{mb: 8, cursor: "pointer"}}>
                    <ArrowsDownFadeAnimation/>
                </Box>

                <Container
                    sx={{
                        backgroundColor: "#262b3d",
                        borderRadius: "20px",
                        padding: 4,
                        display: "flex",
                        mb: 7,
                    }}
                >
                    <Grid container spacing={4} alignItems="center">

                        <Grid item xs={12} md={6}>
                            <Typography
                                sx={{
                                    color: "white",
                                    fontFamily: "Ubuntu, Arial, sans-serif",
                                    lineHeight: "1.6",
                                    fontSize: { xs: "20px", md: "26px" }, // Responsive font size
                                }}
                            >
                                AI-powered language platform for accurate and detailed assessment
                                of speaking and writing skills. Make data-driven decisions about
                                hiring, promoting, and educating your team.
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={6} display="flex" justifyContent="center">
                            <img
                                src="https://optim.tildacdn.net/tild3534-3136-4563-b265-626465653535/-/resize/480x/-/format/webp/assessment_business.png"
                                alt="Assessment"
                                style={{ width: "100%", maxWidth: "400px", borderRadius: "10px" }}
                            />
                        </Grid>
                    </Grid>
                </Container>

                {/* Steps Section Title */}
                <Container sx={{textAlign: "center", mb: 4}}>
                    <Typography variant="h4" sx={{fontWeight: "bold", mb: 1, fontSize: "2.5rem"}}>
                        How does it work?
                    </Typography>
                    <Typography variant="body1" sx={{fontSize: "1.5rem"}}>
                        Three simple steps to set up SmallTalk2Me
                    </Typography>
                </Container>

                {/* Steps Section */}
                <Container>
                    {[
                        {
                            title: "Choose a test",
                            description:
                                "Choose to test speaking skills or writing skills, or both, or design a custom branded test to fit your company's needs.",
                            image: "https://static.tildacdn.net/tild6233-3963-4662-b765-303332376236/online-library.png",
                            step: 1,
                        },
                        {
                            title: "Candidates complete the test remotely",
                            description:
                                "They can take the English fluency assessment test anytime and anywhere using their computer or mobile phone to record their answers.",
                            image: "https://optim.tildacdn.net/tild6165-3936-4232-a161-653166326163/-/resize/264x/-/format/webp/online-test.png",
                            step: 2,
                        },
                        {
                            title: "Get the results",
                            description:
                                "After a candidate completes the test, you get the results instantly. See the CEFR level and language proficiency profile for each candidate.",
                            image: "https://optim.tildacdn.net/tild3239-6634-4962-b561-613436323033/-/resize/480x/-/format/webp/steps-3-image5af4ba5.png",
                            step: 3,
                        },
                        {
                            title: "Automate your testing process",
                            description:
                                "Our web-cloud platform makes it easy for you to request tests and view results. Alternatively, integrate SmallTalk with your system using our API.",
                            image: "https://optim.tildacdn.net/tild3735-3462-4564-b631-396634323438/-/resize/264x/-/format/webp/api.png",
                            step: 4,
                        },
                    ].map((item, index) => (
                        <Grid
                            container
                            key={item.step}
                            spacing={4}
                            alignItems="stretch"
                            sx={{
                                color: "white",
                                py: 6,
                                px: 4,
                                mb: 6,
                                flexDirection: {xs: "column", md: index % 2 === 0 ? "row" : "row-reverse"},
                            }}
                        >
                            <Grid item xs={12} md={6}
                                  sx={{display: "flex", flexDirection: "column", justifyContent: "center"}}>
                                <Box
                                    sx={{
                                        backgroundColor: "#262B3D",
                                        borderRadius: "20px",
                                        p: 4,
                                        height: "100%", // Full height to match the image
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                backgroundColor: "white",
                                                color: "#1b1f2e",
                                                borderRadius: "50%",
                                                width: "50px",
                                                height: "50px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "1.5rem",
                                                fontWeight: "bold",
                                            }}
                                        >
                                            {item.step}
                                        </Box>
                                        <Typography variant="h5" sx={{fontWeight: "bold", fontSize: "2rem"}}>
                                            {item.title}
                                        </Typography>
                                    </Box>
                                    <Typography
                                        sx={{fontSize: "1.5rem", lineHeight: "1.75"}}>{item.description}</Typography>
                                </Box>
                            </Grid>

                            <Grid item xs={12} md={6}
                                  sx={{display: "flex", justifyContent: "center", alignItems: "center"}}>
                                <img src={item.image} alt={item.title}
                                     style={{maxWidth: "100%", borderRadius: "10px"}}/>
                            </Grid>
                        </Grid>
                    ))}
                </Container>
            </Box>
        </section>
    );
};

export default Product;
