import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/system';

const VideoComponent = () => {
  return (
    <VideoContainer>
      <video width="100%" height="auto" controls>
        <source src="./videos/intro.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </VideoContainer>
  );
};

const VideoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%', 
  maxWidth: '800px', 
  margin: '0 auto', 
  height: 'auto',
  padding: '0 20px', 
  [theme.breakpoints.down('md')]: {
    height: 'auto',
    padding: '0 10px', 
  },
}));

export default VideoComponent;
