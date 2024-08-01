import React from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/system';

const VideoComponent = () => {
  return (
    <VideoContainer>
      <video width="auto" height="200px" controls>
        <source src="/videos/howWorks.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </VideoContainer>
  );
};

const VideoContainer = styled(Box)(({ theme }) => ({
  height: '200px',
  width: '560px',
  margin: '30px auto',
  [theme.breakpoints.down('md')]: {
    width: '100%',
    height: 'auto',
  },
}));

export default VideoComponent;
