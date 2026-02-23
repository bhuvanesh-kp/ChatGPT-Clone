import { AppBar, Toolbar, Typography, IconButton, Box, Button } from '@mui/material'

export default function Header({ onToggleSidebar, sidebarOpen }) {
    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                bgcolor: 'background.paper',
                color: 'text.primary',
                borderBottom: 1,
                borderColor: 'divider',
                flexShrink: 0,
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', minHeight: { xs: 48, sm: 56 }, px: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {onToggleSidebar && (
                        <IconButton
                            size="small"
                            onClick={onToggleSidebar}
                            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                            sx={{
                                color: 'text.secondary',
                                mr: 0.5,
                                '&:hover': { bgcolor: 'action.hover' },
                            }}
                        >
                            {sidebarOpen ? '◀' : '▶'}
                        </IconButton>
                    )}
                <Typography
                    variant="subtitle1"
                    sx={{
                        fontWeight: 600,
                        fontSize: '0.95rem',
                    }}
                >
                    ChatGPT Model 5.2
                </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button
                        size="small"
                        sx={{
                            textTransform: 'none',
                            color: 'text.secondary',
                            '&:hover': { bgcolor: 'action.hover' },
                        }}
                    >
                        Share
                    </Button>
                    <IconButton
                        size="small"
                        aria-label="more options"
                        sx={{
                            color: 'text.secondary',
                            fontWeight: 'bold',
                            fontSize: '1.25rem',
                            lineHeight: 1,
                            '&:hover': { bgcolor: 'action.hover' },
                        }}
                    >
                    ⋮
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    )
}