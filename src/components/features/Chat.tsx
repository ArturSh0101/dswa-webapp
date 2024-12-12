// Chat.tsx
import React from 'react';
import { IconButton } from '@mui/material';
import { ChatBubbleOutline } from '@mui/icons-material';

interface ChatProps {
  onClick: () => void;
}

const Chat: React.FC<ChatProps> = ({ onClick }) => {
  return (
    <IconButton onClick={onClick} style={{ position: 'fixed', bottom: 20, right: 20, backgroundColor: '#719BFF', color: 'white' , width:'60px',height:'60px'}}>
      <ChatBubbleOutline style={{ fontSize: '24px' }} />
    </IconButton>
  );
};

export default Chat;
