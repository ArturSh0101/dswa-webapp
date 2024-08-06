import React from "react";
import { Box } from "@mui/material";

interface Subtitle {
  src: string;
  kind?: "subtitles" | "captions";
  srcLang?: string;
  label?: string;
}

interface Props {
  className?: string;
  id?: string;
  width?: string;
  height?: string;
  src?: string;
  subtitles?: Subtitle[];
}

const Video: React.FC<Props> = ({
  className,
  id,
  src,
  width,
  height,
  subtitles,
}) => {
  return (
    <Box 
      className={className} 
      id={id} 
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: width || "100%",
        height: height || "auto",
        overflow: "hidden",
        backgroundColor: "black",
        borderRadius: "8px",
        boxShadow: 3,
      }}
    >
      <video width="100%" height="auto" controls>
        {subtitles &&
          subtitles.map(({ src, kind, srcLang, label }) => (
            <track key={src} src={src} kind={kind} srcLang={srcLang} label={label} />
          ))}
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </Box>
  );
};

export default Video;
