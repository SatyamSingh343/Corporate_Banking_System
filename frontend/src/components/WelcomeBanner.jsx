import React from 'react';
import { Box, Typography, Paper, Chip } from '@mui/material';
import {
    AdminPanelSettings as AdminIcon,
    BusinessCenter as RmIcon,
    Analytics as AnalystIcon,
    WavingHand as HandIcon
} from '@mui/icons-material';

const WelcomeBanner = ({ user }) => {
    const roles = user?.roles || [];
    let roleLabel = 'User';
    let RoleIcon = HandIcon;

    if (roles.includes('ROLE_ADMIN')) {
        roleLabel = 'System Administrator';
        RoleIcon = AdminIcon;
    } else if (roles.includes('ROLE_RELATIONSHIP_MANAGER')) {
        roleLabel = 'Relationship Manager';
        RoleIcon = RmIcon;
    } else if (roles.includes('ROLE_ANALYST')) {
        roleLabel = 'Credit Analyst';
        RoleIcon = AnalystIcon;
    }

    return (
        <Paper
            elevation={0}
            sx={{
                p: 4,
                mb: 4,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: 4,
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                animation: 'fadeIn 0.8s ease-out'
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2
                }}
            >
                <RoleIcon sx={{ fontSize: 60, mb: 1, opacity: 0.9, animation: 'slideUp 0.8s ease-out' }} />
                <Typography
                    variant="h3"
                    component="h1"
                    sx={{
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        animation: 'slideUp 0.8s ease-out 0.1s backwards',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                >
                    Welcome, {user.username}
                </Typography>

                <Box sx={{ animation: 'slideUp 0.8s ease-out 0.2s backwards' }}>
                    <Chip
                        label={roleLabel}
                        sx={{
                            bgcolor: 'rgba(255,255,255,0.2)',
                            color: 'white',
                            fontWeight: 600,
                            backdropFilter: 'blur(4px)',
                            border: '1px solid rgba(255,255,255,0.3)'
                        }}
                    />
                </Box>

                <Typography
                    variant="h6"
                    sx={{
                        mt: 2,
                        maxWidth: 600,
                        opacity: 0.9,
                        fontWeight: 400,
                        animation: 'slideUp 0.8s ease-out 0.3s backwards'
                    }}
                >
                    Welcome to Corporate Banking System. Your dashboard is ready.
                </Typography>
            </Box>

            <Box sx={{
                position: 'absolute',
                top: -50,
                left: -50,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                zIndex: 1
            }} />
            <Box sx={{
                position: 'absolute',
                bottom: -30,
                right: -30,
                width: 150,
                height: 150,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                zIndex: 1
            }} />

        </Paper>
    );
};

export default WelcomeBanner;
