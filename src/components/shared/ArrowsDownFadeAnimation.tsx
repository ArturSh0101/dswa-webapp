import {styled} from "@mui/system";
import {Box} from "@mui/material";
import React from "react";

const FadeAnimation = styled("path")(({ theme }) => ({
    animation: `fade 1.5s infinite ease-in-out`,
    "@keyframes fade": {
        "0%, 100%": {
            opacity: 0,
        },
        "50%": {
            opacity: 1,
        },
    },
}));

// Styled SVG component with individual delays for each path
const FadingArrow = styled("svg")({
    width: 23,
    height: 54,
    "& path:nth-of-type(1)": {
        animationDelay: "0s",
    },
    "& path:nth-of-type(2)": {
        animationDelay: "0.5s",
    },
    "& path:nth-of-type(3)": {
        animationDelay: "1s",
    },
});

export const ArrowsDownFadeAnimation = () => {
    return (
        <Box display="flex" justifyContent="center">
            <FadingArrow
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 23 54"
                fill="none"
            >
                <FadeAnimation
                    d="M2 22L10.775 31.2368C11.1693 31.6518 11.8307 31.6518 12.225 31.2368L21 22"
                    stroke="white"
                    strokeWidth="4"
                />
                <FadeAnimation
                    d="M2 42L10.775 51.2368C11.1693 51.6518 11.8307 51.6518 12.225 51.2368L21 42"
                    stroke="white"
                    strokeWidth="4"
                />
                <FadeAnimation
                    d="M2 2L10.775 11.2368C11.1693 11.6518 11.8307 11.6518 12.225 11.2368L21 2"
                    stroke="white"
                    strokeWidth="4"
                />
            </FadingArrow>
        </Box>
    );
};
