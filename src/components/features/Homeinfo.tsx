import React, {useState} from "react";
import {
    Container,
    Typography,
    Button,
    Box,
    Grid,
    CardHeader, Card, Collapse, CardContent, IconButton
} from "@mui/material";
import {styled} from "@mui/system";
import Video from "./Video";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


const ExpandMore = styled((props) => {
    const {expand, ...other} = props;
    return <IconButton {...other} />;
})(({theme, expand}) => ({
    transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
    transition: theme.transitions ? theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
    }) : 'none', // Adding a fallback in case theme.transitions is undefined
}));

const Homeinfo = () => {

    const [expandedIndex, setExpandedIndex] = useState(null);

    const handleExpandClick = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <Container sx={{marginTop: "1rem", width: {md: "100%"}}}>
            <Grid
                container
                spacing={4}
                alignItems="center"
                sx={{backgroundPosition: "center", height: {xs: "auto", md: "38.125rem"}}}
            >
                <Grid item xs={12} md={6}>
                    <Box
                        sx={{
                            width: {md: "100%"},
                            marginLeft: {md: "0", lg: "10%"},
                            marginTop: {xs: "2rem", md: "5vw"},
                            textAlign: {xs: "center", md: "center", lg: "left"},
                        }}
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                fontSize: {xs: "2rem", md: "3rem"},
                                fontWeight: 700,
                                lineHeight: {xs: "2.5rem", md: "3.625rem"},
                                textAlign: {xs: "center", md: "center", lg: "left"},
                            }}
                        >
                            Diginnovain
                        </Typography>
                        <Typography
                            variant="h5"
                            sx={{
                                fontSize: {xs: "1.5rem", md: "1.875rem"},
                                textAlign: {xs: "center", md: "center", lg: "left"},
                            }}
                        >
                            Automate the Extraction, Scraping, and Structuring of Web Data.
                        </Typography>
                        <Typography
                            variant="body1"
                            paragraph
                            sx={{
                                marginTop: "1.25rem",
                                fontSize: {xs: "0.875rem", md: "0.9375rem"},
                                color: "#222222b7",
                                textAlign: {xs: "center", md: "center", lg: "left"},
                            }}
                        >
                            Streamline your workflow by implementing automated systems to
                            effortlessly gather, scrape, and organize data from various
                            websites. With this approach, you can enhance efficiency and
                            accuracy in collecting and structuring valuable information sourced
                            from the web.
                        </Typography>
                        {/*<Button*/}
                        {/*    variant="outlined"*/}
                        {/*    sx={{*/}
                        {/*        backgroundColor: "black",*/}
                        {/*        color: "#fff",*/}
                        {/*        borderRadius: "1.875rem",*/}
                        {/*        width: "10.3125rem",*/}
                        {/*        height: "3.4375rem",*/}
                        {/*        marginTop: "1.875rem",*/}
                        {/*        fontSize: "1rem",*/}
                        {/*        fontWeight: 600,*/}
                        {/*        border: "0.1875rem solid black",*/}
                        {/*        textTransform: "none",*/}
                        {/*        margin: {xs: "0 auto", md: "0 auto", lg: "0"},*/}
                        {/*        "&:hover": {*/}
                        {/*            backgroundColor: "#fff",*/}
                        {/*            color: "black",*/}
                        {/*            border: "0.1875rem solid black",*/}
                        {/*        },*/}
                        {/*    }}*/}
                        {/*>*/}
                        {/*    Start Now*/}
                        {/*</Button>*/}
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Box sx={{display: "flex", justifyContent: "center"}}>
                        <img
                            src="/images/home.svg"
                            alt="product"
                        />
                    </Box>
                </Grid>
            </Grid>

            <Box sx={{marginTop: "0", width: "100%"}}>
                <Grid
                    container
                    spacing={4}
                    sx={{
                        maxWidth: "90rem",
                        margin: "1.875rem auto",
                    }}
                >
                    <Grid item xs={12}>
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
                    </Grid>
                </Grid>
                <Typography
                    sx={{
                        textAlign: "center",
                        marginTop: {xs: "3rem", md: "5rem"},
                        marginBottom: "0.9375rem",
                        fontSize: {xs: "1.125rem", md: "1.375rem"},
                        fontWeight: 600,
                    }}
                >
                    Maximize Your Business Potential with Cutting-Edge Web Data Scraping
                    Product
                </Typography>
                <Typography
                    sx={{
                        textAlign: "center",
                        maxWidth: "90%",
                        margin: "0 auto",
                        fontSize: {xs: "0.875rem", md: "1rem"},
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
                        textAlign: "center",
                        fontSize: {xs: "2rem", md: "2.75rem"},
                        fontWeight: 50,
                        marginTop: {xs: "4rem", md: "6.25rem"},
                        marginBottom: {xs: "2rem"},
                    }}
                >
                    <Box component="span" sx={{fontWeight: 600}}>
                        Benefits
                    </Box>{" "}
                    Our Users Receive from{" "}
                    <Box component="span" sx={{fontWeight: 600}}>
                        Diginnovain
                    </Box>
                </Typography>
            </Box>

            <Box sx={{display: "flex", justifyContent: "center"}}>
                <img
                    src="/images/mechanics.png"
                    alt="product"
                    style={{width: "80%"}}
                />
            </Box>

            <Grid
                container
                sx={{
                    marginTop: "3.125rem",
                    gap: "1.875rem",
                    justifyContent: "center",
                }}
            >
                {[
                    {
                        title: "Simplified Data Access",
                        description:
                            "Say goodbye to the complexities of traditional data extraction methods. With Diginnovain, accessing and using web data is straightforward and hassle-free.",
                    },
                    {
                        title: "Strategic Advantage",
                        description:
                            "Our tool enables you to leverage the full potential of web data, providing you with insights that can inform your strategic decisions and give you a competitive edge in the market.",
                    },
                    {
                        title: "Time and Cost Efficiency",
                        description:
                            "By automating the data extraction and structuring process, our product saves you time and reduces the costs associated with manual data handling.",
                    },
                    {
                        title: "Scalability",
                        description:
                            "Whether you're a small business or a large enterprise, our solution scales to meet your data needs, allowing you to handle large volumes of information with ease.",
                    },
                ].map((item, index) => (
                    <Grid
                        item
                        xs={12}
                        md={4}
                        lg={4}
                        key={index}
                        sx={{
                            textAlign: { xs: "center", md: "center", lg: "left" },
                            padding: "1.5rem",
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, #ffffff, #f9f9f9)",
                            boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                            transition: "transform 0.3s ease, box-shadow 0.3s ease",
                            "&:hover": {
                                transform: "translateY(-5px)",
                                boxShadow: "0 12px 24px rgba(0, 0, 0, 0.15)",
                                background: "linear-gradient(135deg, #e9e9fd\n, #ffffff)",
                            },
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: "bold",
                                marginBottom: "0.75rem",
                                color: "#333",
                                textShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
                            }}
                        >
                            {item.title}
                        </Typography>
                        <Typography
                            sx={{
                                color: "#555",
                                lineHeight: "1.6",
                            }}
                        >
                            {item.description}
                        </Typography>
                    </Grid>
                ))}
            </Grid>

            <Grid
                container
                spacing={4}
                sx={{
                    justifyContent: "center",
                    margin: "3.125rem auto",
                    width: "90%",
                    padding: "0.625rem 1.25rem",
                    textAlign: "center",
                    marginBottom: "7rem",
                }}
            >
                {[
                    {
                        problem: "Inaccurate or Incomplete Data",
                        solution:
                            "Our AI-driven algorithms ensure the highest level of data accuracy. We automatically clean and validate the data during extraction, delivering reliable, ready-to-use information without the need for manual intervention.",
                    },
                    {
                        problem: "Inability to Handle Complex Websites",
                        solution:
                            "Our advanced scraping technology is designed to handle dynamic content seamlessly. We ensure that all relevant data is captured accurately, even from modern, interactive websites that load content asynchronously.",
                    },
                    {
                        problem: "Complex and Time-Consuming",
                        solution:
                            "We've simplified the setup process with an intuitive, user-friendly interface that allows anyone to configure and start scraping quickly, without needing deep technical expertise.",
                    },
                    {
                        problem: "Limited Flexibility and Customization",
                        solution:
                            "Our platform offers extensive customization capabilities, allowing you to tailor every aspect of the scraping process, from targeting specific data types to choosing how the data is structured and delivered.",
                    },
                    {
                        problem: "Performance Issues at Scale",
                        solution:
                            "Our solutions are built to scale with your needs, efficiently handling large-scale data extraction without compromising on speed or performance, ensuring smooth operations no matter the volume.",
                    },
                    {
                        problem: "Poor Customer Support",
                        solution:
                            "Our dedicated support team is always available to provide prompt and knowledgeable assistance. We ensure that any issues you encounter are resolved quickly, helping you maintain uninterrupted data flow.",
                    },
                ].map((item, index) => (
                    <Grid item xs={12} md={6} key={index}>
                        <Card
                            sx={{
                                boxShadow: "0 12px 24px rgba(0, 0, 0, 0.15)", // Elevated shadow
                                borderRadius: "16px", // Smooth rounded corners
                                overflow: "hidden",
                                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                                backdropFilter: "blur(10px)", // Glassmorphism effect
                                background: "rgba(255, 255, 255, 0.75)", // Semi-transparent background
                                border: "1px solid rgba(255, 255, 255, 0.2)", // Light border for emphasis
                                "&:hover": {
                                    transform: "scale(1.05)", // More noticeable lift on hover
                                    boxShadow: "0 16px 32px rgba(0, 0, 0, 0.2)", // Stronger shadow on hover
                                },
                            }}
                        >
                            <CardHeader
                                title={
                                    <Typography
                                        variant="h7"
                                        sx={{
                                            fontWeight: "bold",
                                            color: "#2c3e50",
                                            background: "linear-gradient(135deg, #a0a0ff, #66b8ff)", // Gradient text
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                        }}
                                    >
                                        Problem: {item.problem}
                                    </Typography>
                                }
                                action={
                                    <ExpandMore
                                        expand={expandedIndex === index}
                                        onClick={() => handleExpandClick(index)}
                                        aria-expanded={expandedIndex === index}
                                        aria-label="show more"
                                    >
                                        <ExpandMoreIcon sx={{color: "#888"}}/>
                                    </ExpandMore>
                                }
                                sx={{
                                    cursor: "pointer",
                                    padding: "1rem",
                                    background: "rgba(255, 255, 255, 0.5)",
                                    borderBottom: "1px solid rgba(255, 255, 255, 0.3)"
                                }} // Glassy effect for header
                                onClick={() => handleExpandClick(index)}
                            />
                            <Collapse in={expandedIndex === index} timeout="auto" unmountOnExit>
                                <hr/>
                                <CardContent
                                    sx={{
                                        background: "rgba(255, 255, 255, 0.85)", // Semi-transparent content
                                        padding: "1.5rem",
                                        borderTop: "1px solid rgba(255, 255, 255, 0.2)",
                                        transition: "background-color 0.3s ease",
                                    }}
                                >
                                    <Typography
                                        variant="body1"
                                        sx={{color: "#34495e", lineHeight: "1.75"}}
                                    >
                                        <strong>Diginnovain Solution:</strong> {item.solution}
                                    </Typography>
                                </CardContent>
                            </Collapse>
                        </Card>
                    </Grid>
                ))}
            </Grid>

        </Container>
    );
};

const StyledBox = styled(Box)({
    width: "100%",
    maxWidth: "29rem",
    marginTop: "2.125rem",
    height: '100%',
    paddingTop: "2rem",
    borderRadius: "0.75rem",
    padding: "1rem",
    textAlign: "center",
});

const StyledTypography = styled(Typography)({
    maxWidth: "16.25rem",
    color: "#0a0812",
    fontSize: "1rem",
    textAlign: "center",
    marginTop: "1.25rem",
    margin: "0 auto",
});

const StyleTypography = styled(Typography)({
    fontSize: "1.375rem",
    fontWeight: 700,
    textAlign: "center",
    maxWidth: "16.25rem",
    marginTop: "1.5rem",
    margin: "0 auto",
});

export default Homeinfo;
