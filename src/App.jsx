import './App.css'
import ChatHistory from "./../components/ChatHistory"
import Main from './../components/Main'
import Header from '../components/Header'
import { useState } from 'react'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
})

const prevChat = [
  {
    "chatId": 1,
    "Description": "some random stuff about this description 1",
    "chat": [
      {
        "conversation_id": 1,
        "user": "hello",
        "chatgpt": "hello , how are u today"
      },
      {
        "conversation_id": 2,
        "user": "I need your help in solving maths homework",
        "chatgpt": "Very good i will very happy in assisting u in your homwwork"
      },
    ],
    "isActive": false,
  },
  {
    "chatId": 2,
    "Description": "some random stuff about this description 2",
    "chat": [
      {
        "conversation_id": 1,
        "user": "hello monday",
        "chatgpt": "hello , how are u today sunday"
      },
      {
        "conversation_id": 2,
        "user": "I need your help in solving coding homework",
        "chatgpt": "Sorry i will not be helping u in your homwwork"
      },
    ],
    "isActive": false,
  },
]

function App() {
  const [chat, setChat] = useState(prevChat)
  const [openChat, setOpenChat] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleDisplayConversion = (id) => {
    const updateChat = chat.map((el) => ({
      ...el,
      isActive: el.chatId === id,
    }))
    setChat(updateChat)
    const selected = chat.find((el) => el.chatId === id)
    setOpenChat(selected?.chat ?? [])
  }

  const handleCreateNewChat = () => {
    if (openChat.length === 0) {
      return
    }

    const activeEmptyChat = chat.find((el) => el.isActive && el.chat.length === 0)
    if (activeEmptyChat) {
      return
    }

    const maxChatId = Math.max(...chat.map((el) => el.chatId), 0)
    const newChatId = maxChatId + 1
    const newChat = {
      chatId: newChatId,
      Description: `New chat ${newChatId}`,
      chat: [],
      isActive: true,
    }
    const updateChat = chat.map((el) => ({
      ...el,
      isActive: false,
    }))
    setChat([...updateChat, newChat])
    setOpenChat([])
  }

  const handlePrompt = (msg) => {
    console.log(msg , " is pased from user to prompt to gpt")
    if (!msg || msg.trim() === '') {
      return
    }

    const selected = chat.find((el) => el.isActive === true)

    let conversationId = 1
    if (selected) {
      conversationId = selected.chat.length > 0
        ? Math.max(...selected.chat.map((el) => el.conversation_id), 0) + 1
        : 1
    }

    const newConversation = {
      conversation_id: conversationId,
      user: msg,
      chatgpt: "thinking ..."
    }

    setChat((prevChat) => {
      let activeChat = prevChat.find((el) => el.isActive === true)

      if (!activeChat) {
        const maxChatId = Math.max(...prevChat.map((el) => el.chatId), 0)
        const newChatId = maxChatId + 1

        activeChat = {
          chatId: newChatId,
          Description: msg.substring(0, 30) + (msg.length > 30 ? '...' : ''),
          chat: [newConversation],
          isActive: true,
        }

        const updatedChat = prevChat.map((el) => ({
          ...el,
          isActive: false,
        }))

        return [...updatedChat, activeChat]
      }

      const updatedChat = prevChat.map((el) => {
        if (el.chatId !== activeChat.chatId) {
          return el
        }

        // Only update Description when it's the first message (new chat)
        const isFirstMessage = el.chat.length === 0
        const updatedDescription = isFirstMessage
          ? msg.substring(0, 30) + (msg.length > 30 ? '...' : '')
          : el.Description

        return {
          ...el,
          chat: [...el.chat, newConversation],
          Description: updatedDescription,
        }
      })

      return updatedChat
    })

    if (!selected) {
      setOpenChat([newConversation])
    } else {
      setOpenChat((prevOpenChat) => [...prevOpenChat, newConversation])
      console.log(openChat)
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className={`app-root ${!sidebarOpen ? 'app-sidebar-collapsed' : ''}`}>
        <div className="app-sidebar">
          <div className="app-sidebar-paper">
            <ChatHistory
              chatList={chat}
              handleDisplayConversion={handleDisplayConversion}
              onCreateNewChat={handleCreateNewChat}
              onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
              sidebarOpen={sidebarOpen}
            />
          </div>
        </div>

        <div className="app-main">
          <div className="app-main-paper">
            <Header
              onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
              sidebarOpen={sidebarOpen}
            />
            <Main openChat={openChat} handlePrompt={handlePrompt} />
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
