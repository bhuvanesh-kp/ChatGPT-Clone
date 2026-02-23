import { List, ListItemButton, ListItemText, Typography, Box, IconButton, Button } from '@mui/material'

function ChatHistory({ chatList, handleDisplayConversion, onCreateNewChat, onToggleSidebar, sidebarOpen, user }) {
    const displayName = user?.name ?? 'User'
    const email = user?.email ?? 'user@example.com'
    const initials = displayName
        .split(/\s+/)
        .map((s) => s[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box
                sx={{
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    py: 1,
                    px: 1,
                    borderBottom: 1,
                    borderColor: 'divider',
                }}
            >
                <IconButton
                    size="small"
                    onClick={onToggleSidebar}
                    aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                    sx={{
                        color: 'text.secondary',
                        '&:hover': { bgcolor: 'action.hover' },
                    }}
                >
                    {sidebarOpen ? '◀' : '▶'}
                </IconButton>
            </Box>
            <List disablePadding sx={{ py: 1, borderBottom: 1, borderColor: 'divider' }}>
                <ListItemButton
                    onClick={onCreateNewChat}
                    sx={{
                        mx: 1,
                        mb: 0.5,
                        borderRadius: 1,
                        border: 1,
                        borderColor: 'divider',
                        borderStyle: 'dashed',
                        '&:hover': {
                            bgcolor: 'action.hover',
                            borderColor: 'primary.main',
                        },
                    }}
                >
                    <Box
                        sx={{
                            mr: 1,
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            fontWeight: 'bold',
                        }}
                    >
                        +
                    </Box>
                    <ListItemText
                        primary={
                            <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }}>
                                New chat
                            </Typography>
                        }
                    />
                </ListItemButton>
            </List>
            <List disablePadding sx={{ py: 1, flex: 1, overflow: 'auto', minHeight: 0 }}>
                {chatList.map((el) =>
                    <DisplayMetaData
                        key={el.chatId}
                        metaData={el.Description}
                        id={el.chatId}
                        isActive={el.isActive}
                        handleDisplayConversion={handleDisplayConversion}
                    />
                )}
            </List>
            <Box
                sx={{
                    flexShrink: 0,
                    borderTop: 1,
                    borderColor: 'divider',
                    p: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    bgcolor: 'grey.50',
                    '&:hover': { bgcolor: 'grey.100' },
                    borderRadius: 0,
                }}
            >
                <Box
                    sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        flexShrink: 0,
                    }}
                >
                    {initials}
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" noWrap sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                        {displayName}
                    </Typography>
                    <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: 'block' }}>
                        {email}
                    </Typography>
                </Box>
                <Button
                    size="small"
                    sx={{
                        textTransform: 'none',
                        color: 'text.secondary',
                        fontSize: '0.75rem',
                        minWidth: 'auto',
                        px: 1,
                        '&:hover': { bgcolor: 'action.hover' },
                    }}
                >
                    Upgrade
                </Button>
            </Box>
        </Box>
    )
}

function DisplayMetaData({ metaData, handleDisplayConversion, id, isActive }) {
    return (
        <ListItemButton
            selected={isActive}
            onClick={() => handleDisplayConversion(id)}
            sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: 1,
                '&.Mui-selected': {
                    bgcolor: 'action.selected',
                },
                '&.Mui-selected:hover': {
                    bgcolor: 'action.selected',
                },
            }}
        >
            <ListItemText
                primary={
                    <Typography variant="body2" noWrap title={metaData}>
                        {metaData}
                    </Typography>
                }
            />
        </ListItemButton>
    )
}

export default ChatHistory