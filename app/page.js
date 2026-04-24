'use client'
import { Box, Stack, TextField, Button } from "@mui/material";
import SendIcon from '@mui/icons-material/Send';
import { useState } from "react";

export default function Home() {
  // Store chat messages
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I'm your personal Academic Advisor, how can I assist you today?",
    }
  ])

  // Store current input message
  const [message, setMessage] = useState('')

  const sendMessage = async () => {
    // Clear input field
    setMessage('')

    // Add user message and empty assistant message for streaming
    setMessages((messages) => [
      ...messages,
      { role: "user", content: message },
      { role: "assistant", content: '' },
    ])

  // Send messages to backend API
  const response = await fetch('/api/chat', {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify([...messages, { role: 'user', content: message }]),
    })
    

    // Read streaming response
    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    let result = ''

    // Process streamed chunks from backend
    return reader.read().then(function processText({ done, value }) {
      if (done) {
        return result
      }
      const text = decoder.decode(value || new Int8Array(), { stream: true })

      // Update last assistant message as text streams in
      setMessages((messages) => {
        let lastMessage = messages[messages.length - 1]
        let otherMessages = messages.slice(0, messages.length - 1)
        return [
          ...otherMessages,
          {
            ...lastMessage,
            content: lastMessage.content + text,
          },
        ]
      })
      return reader.read().then(processText)
    })
  }

  return (
    <Box
      width="100vw"
      height="100vh"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      // Page background gradient
      sx={{ 
        background: 'linear-gradient(45deg, #8D4E85, #4B0082)'
      }}
    >
      <Stack
        direction="column"
        width="700px"
        height="700px"
        border="3px solid #9370DB"
        borderRadius={12}
        p={2}
        spacing={3}
        // Chatbox gradient
        sx={{
          background: 'linear-gradient(to bottom, #D8AADD, #D4A5D7)'
        }}
      >
        <Stack
          direction="column"
          spacing={2}
          flexGrow={1}
          overflow="auto"
          maxHeight="100%"
        >
          {messages.map((message, index) => (
            <Box
              key={index}
              display='flex'
              justifyContent={
                message.role === 'assistant' ? 'flex-start' : 'flex-end'
              }
            >
              <Box
                // Message bubble gradient
                sx={{ 
                  background: 'linear-gradient(200deg, #8D4E85, #4B0082)'
                }}
                color="white"
                borderRadius={10}
                p={3}
                boxShadow="0 3px 5px 2px rgba(75, 0, 130, .3)"
              >
                {message.content}
              </Box>
            </Box>
          ))}
        </Stack>
        <Stack direction="row" spacing={2}>
          <TextField
            label="Type your message"
            fullWidth
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            sx={{
              borderRadius: '20px',
              '& .MuiOutlinedInput-root': {
                borderRadius: '30px',
              }
            }}
          />
          <Button
            variant="contained" 
            onClick={sendMessage} 
            sx={{ 
              minWidth: 'auto',
              padding: '16px',
              background: 'linear-gradient(45deg, #8D4E85, #4B0082)',
              borderRadius: '30px'
            }}
          >
            <SendIcon sx={{ transform: 'rotate(-45deg)' }} />
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}