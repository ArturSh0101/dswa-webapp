"use client";

import React from "react";
import {Box, Button, Typography, Container, Grid} from "@mui/material";
import {styled} from "@mui/system";
import {ArrowsDownFadeAnimation} from "@/components/shared/ArrowsDownFadeAnimation";
import Video from "@/components/features/Video";
import Link from "next/link";

interface Props {
    id: string;
}

const Product: React.FC<Props> = ({id}) => {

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
                            Unlock Data from Any Website, Seamlessly
                        </Typography>
                    </Box>
                    <Box sx={{flex: 1}}>
                        <Typography variant="body1" sx={{fontSize: "1.5rem", mb: 2}}>
                            The Ultimate{" "}
                            <Typography component="span" sx={{backgroundColor: "#9d3df9", px: 1, borderRadius: 1}}>
                                Web Scraping
                            </Typography>{" "}
                            Solution for Accurate, Efficient, and Ethical Data Extraction.
                        </Typography>
                        <Box sx={{display: "flex", gap: 2, mt: 4}}>
                            <Link href="https://app.diginnovain.com/login" passHref>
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
                                    Start Now
                                </Button>
                            </Link>
                        </Box>
                    </Box>
                </Container>

                <Box
                    display={'flex'}
                    justifyContent={'center'}
                    sx={{mb: 8, cursor: "pointer"}}>
                    <ArrowsDownFadeAnimation/>
                </Box>

                <Box
                    display={'flex'}
                    justifyContent={'center'}
                    sx={{mb: 8, cursor: "pointer"}}>
                    <Video
                        src="./videos/product.mp4"
                        width="80%"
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
                                    fontSize: {xs: "20px", md: "26px"}, // Responsive font size
                                }}
                            >
                                Our state-of-the-art web scraping tool is expertly crafted to seamlessly extract data
                                from any website, providing unparalleled accuracy, efficiency, and adaptability to
                                empower data-driven decision-making and meet diverse data-gathering needs
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={6} display="flex" justifyContent="center">
                            <img
                                src="/images/automate_prev_ui.png"
                                alt="Assessment"
                                style={{width: "100%", maxWidth: "600px", borderRadius: "10px",}}
                            />
                        </Grid>
                    </Grid>
                </Container>

                {/* Steps Section Title */}
                <Container sx={{textAlign: "center", mb: 4}}>
                    <Typography variant="h4" sx={{fontWeight: "bold", mb: 1, fontSize: "2.5rem"}}>
                        How does it work?
                    </Typography>
                </Container>

                {/* Steps Section */}
                <Container>
                    {[
                        {
                            title: "Target Website",
                            description:
                                "Scraping Target's website offers the ability to extract a wealth of valuable data. This data can be leveraged to gain insights into market trends, monitor competitor pricing, and enhance decision-making for inventory management, pricing strategies, and promotional planning",
                            image: "images/target-website.png",
                            step: 1,
                        },
                        {
                            title: "Custom Scraping Setup",
                            description:
                                "Configure our tool to extract data precisely the way you need",
                            image: "images/setting-ease-access.png",
                            step: 2,
                        },
                        {
                            title: "Automated Data Collection",
                            description:
                                "Run the scraper and collect data in your preferred format (CSV, JSON, Excel, or database)",
                            image: "/images/data-collection.png",
                            step: 3,
                        },
                        {
                            title: "Deliver Actionable Insights",
                            description:
                                "Gain access to meticulously cleaned, organized, and ready-to-use data tailored to your business needs, empowering your team to make informed decisions, optimize processes, and drive growth with confidence and efficiency",
                            image: "images/centralized-secure.png",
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
                <Container sx={{textAlign: "center", mb: 4}}>
                    <Typography variant="h4" sx={{fontWeight: "bold", mb: 6, fontSize: "2.5rem"}}>
                        Chat usage
                    </Typography>
                    <Box
                        display={'flex'}
                        justifyContent={'center'}
                        sx={{mb: 8, cursor: "pointer"}}>
                        <Video
                            src="./videos/chatUsage.mp4"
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
                </Container>
            </Box>
        </section>
    );
};

export default Product;
