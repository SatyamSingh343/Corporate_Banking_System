import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
    AppBar,
    Box,
    CssBaseline,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
    Avatar,
    Menu,
    MenuItem,
    Container
} from '@mui/material';
import {
    Menu as MenuIcon,
    People as PeopleIcon,
    Business as BusinessIcon,
    Assignment as AssignmentIcon,
    Logout as LogoutIcon,
    Dashboard as DashboardIcon,
    AccountCircle
} from '@mui/icons-material';
import { logout } from '../store/authSlice';
import ClientList from './ClientList';
import ClientForm from './ClientForm';
import CreditRequestList from './CreditRequestList';
import CreditRequestForm from './CreditRequestForm';
import UserList from './UserList';
import UserForm from './UserForm';
import WelcomeBanner from '../components/WelcomeBanner';

const drawerWidth = 260;

const Dashboard = (props) => {
    const { window } = props;
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [anchorEl, setAnchorEl] = React.useState(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useSelector((state) => state.auth);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleClose();
        dispatch(logout());
        navigate('/login');
    };

    const roles = user?.roles || [];
    const isAdmin = roles.includes('ROLE_ADMIN');
    const isRM = roles.includes('ROLE_RELATIONSHIP_MANAGER');
    const isAnalyst = roles.includes('ROLE_ANALYST');

    const drawer = (
        <div>
            <Toolbar sx={{ justifyContent: 'center', py: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}></div>
                    <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '0.05em' }}>
                        CorpBank
                    </Typography>
                </Box>
            </Toolbar>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
            <List>
                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/dashboard" selected={location.pathname === '/dashboard'}>
                        <ListItemIcon><DashboardIcon /></ListItemIcon>
                        <ListItemText primary="Overview" />
                    </ListItemButton>
                </ListItem>
                {isAdmin && (
                    <ListItem disablePadding>
                        <ListItemButton component={Link} to="/dashboard/users" selected={location.pathname.includes('/users')}>
                            <ListItemIcon><PeopleIcon /></ListItemIcon>
                            <ListItemText primary="User Management" />
                        </ListItemButton>
                    </ListItem>
                )}
                {isRM && (
                    <ListItem disablePadding>
                        <ListItemButton component={Link} to="/dashboard/clients" selected={location.pathname.includes('/clients')}>
                            <ListItemIcon><BusinessIcon /></ListItemIcon>
                            <ListItemText primary="My Clients" />
                        </ListItemButton>
                    </ListItem>
                )}
                {(isRM || isAnalyst) && (
                    <ListItem disablePadding>
                        <ListItemButton component={Link} to="/dashboard/requests" selected={location.pathname.includes('/requests')}>
                            <ListItemIcon><AssignmentIcon /></ListItemIcon>
                            <ListItemText primary="Credit Requests" />
                        </ListItemButton>
                    </ListItem>
                )}
            </List>
            <Box sx={{ flexGrow: 1 }} />
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
            <List>
                <ListItem disablePadding>
                    <ListItemButton onClick={handleLogout}>
                        <ListItemIcon><LogoutIcon /></ListItemIcon>
                        <ListItemText primary="Sign Out" />
                    </ListItemButton>
                </ListItem>
            </List>
        </div>
    );

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
            <CssBaseline />
            <AppBar
                position="fixed"
                sx={{
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    ml: { sm: `${drawerWidth}px` },
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Box sx={{ flexGrow: 1 }} />

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500, display: { xs: 'none', sm: 'block' } }}>
                            {user?.username}
                        </Typography>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleMenu}
                            color="inherit"
                        >
                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main', fontSize: 14 }}>
                                {user?.username?.[0]?.toUpperCase()}
                            </Avatar>
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorEl}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorEl)}
                            onClose={handleClose}
                        >
                            <MenuItem onClick={handleLogout}>Logout</MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>
            <Box
                component="nav"
                sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
                aria-label="mailbox folders"
            >
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true,
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', sm: 'block' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                    open
                >
                    {drawer}
                </Drawer>
            </Box>
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}
            >
                <Toolbar />
                <Container maxWidth="lg" sx={{ mt: 2 }}>
                    <Routes>
                        <Route path="/" element={<WelcomeBanner user={user} />} />
                        <Route path="/clients" element={<ClientList />} />
                        <Route path="/clients/new" element={<ClientForm />} />
                        <Route path="/clients/edit/:id" element={<ClientForm />} />
                        <Route path="/requests" element={<CreditRequestList />} />
                        <Route path="/requests/new" element={<CreditRequestForm />} />
                        <Route path="/users" element={<UserList />} />
                        <Route path="/users/new" element={<UserForm />} />
                    </Routes>
                </Container>
            </Box>
        </Box>
    );
};

export default Dashboard;
