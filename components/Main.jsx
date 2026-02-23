import { Box, Typography, TextField, Button } from '@mui/material'
import { useState } from 'react'

function Main({ openChat, handlePrompt }) {
    const [inputPrompt, setInputPrompt] = useState("")

    const handleInputPrompt = (e) => {
        setInputPrompt(e.target.value)
    }

    const handleSubmit = () => {
        handlePrompt(inputPrompt)
        setInputPrompt("")
    }

    const showWelcomeMessage = openChat.length === 0

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', gap: 2, p: 3 }}>
            <Box sx={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
                {showWelcomeMessage ? (
                    <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', height: '100%', px: 2 }}>
                        <Typography
                            variant="h5"
                            sx={{
                                color: 'text.primary',
                                fontWeight: 600,
                            }}
                        >
                            Hello, Good morning
                        </Typography>
                    </Box>
                ) : (
                    openChat.map((el) => <DisplayConversion el={el} key={el.conversation_id} />)
                )}
            </Box>
            <Box
                component="form"
                sx={{
                    display: 'flex',
                    gap: 1.5,
                    alignItems: 'flex-end',
                    flexShrink: 0,
                }}
            >
                <TextField
                    fullWidth
                    placeholder="Message ChatGPT..."
                    value={inputPrompt}
                    onChange={handleInputPrompt}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()
                            handleSubmit()
                        }
                    }}
                    variant="outlined"
                    multiline
                    maxRows={3}
                    minRows={1}
                    size="small"
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 1.5,
                            bgcolor: 'grey.50',
                            fontSize: '0.875rem',
                            alignItems: 'flex-end',
                            '& fieldset': {
                                borderColor: 'grey.300',
                                borderWidth: 1,
                            },
                            '&.Mui-focused': {
                                bgcolor: 'background.paper',
                                '& fieldset': {
                                    borderColor: 'primary.main',
                                    borderWidth: 1.5,
                                },
                            },
                            '& .MuiOutlinedInput-input': {
                                py: 1,
                                px: 1.5,
                                '&::placeholder': {
                                    color: 'text.secondary',
                                    opacity: 0.8,
                                },
                            },
                        },
                    }}
                />
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={!inputPrompt.trim()}
                    size="small"
                    sx={{
                        px: 2,
                        py: 1,
                        borderRadius: 1.5,
                        textTransform: 'none',
                        fontWeight: 600,
                        minWidth: 80,
                        fontSize: '0.875rem',
                        boxShadow: 'none',
                        '&:hover': { boxShadow: 1 },
                    }}
                >
                    Send
                </Button>
            </Box>
        </Box>
    )
}

function DisplayConversion({ el }) {
    return (
        <Box key={el.conversation_id} sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                }}
            >
                <Typography
                    variant="body1"
                    sx={{
                        px: 2,
                        py: 1.5,
                        borderRadius: 2,
                        maxWidth: '75%',
                        bgcolor: 'grey.200',
                    }}
                >
                    {el.user}
                </Typography>
            </Box>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                }}
            >
                <Typography
                    variant="body1"
                    sx={{
                        maxWidth: '75%',
                        color: 'text.primary',
                    }}
                >
                    {el.chatgpt}
                </Typography>
            </Box>
        </Box>
    )
}

export default Main