import React, { useEffect, useState, useCallback } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Box, TextField, InputAdornment, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import clientService from '../services/client.service';
import { useSelector } from 'react-redux';
import { Search as SearchIcon, Edit as EditIcon, Clear as ClearIcon } from '@mui/icons-material';

const ClientList = () => {
    const [clients, setClients] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const { user } = useSelector((state) => state.auth);
    const isRM = user?.roles?.includes('ROLE_RELATIONSHIP_MANAGER');

    const fetchClients = useCallback(() => {
        if (searchQuery.trim()) {
            clientService.searchClients(searchQuery).then(
                (response) => setClients(response.data),
                (error) => console.error("Search failed")
            );
        } else {
            clientService.getClients().then(
                (response) => setClients(response.data),
                (error) => console.error("Fetch failed")
            );
        }
    }, [searchQuery]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchClients();
        }, 500); // 500ms debounce
        return () => clearTimeout(timeoutId);
    }, [fetchClients]);

    const handleClearSearch = () => {
        setSearchQuery("");
    };

    return (
        <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>Corporate Clients</Typography>
                {isRM && (
                    <Button
                        variant="contained"
                        component={Link}
                        to="/dashboard/clients/new"
                        sx={{ background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)' }}
                    >
                        Onboard Client
                    </Button>
                )}
            </Box>

            {/* Search Bar */}
            {isRM && (
                <Box sx={{ mb: 3 }}>
                    <TextField
                        fullWidth
                        placeholder="Search by Company Name or Industry..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        variant="outlined"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                            endAdornment: searchQuery && (
                                <InputAdornment position="end">
                                    <IconButton onClick={handleClearSearch}>
                                        <ClearIcon />
                                    </IconButton>
                                </InputAdornment>
                            ),
                            sx: { borderRadius: 2 }
                        }}
                    />
                </Box>
            )}

            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'background.default' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 600 }}>Company Name</TableCell>
                            <TableCell sx={{ fontWeight: 600 }}>Industry</TableCell>
                            <TableCell sx={{ fontWeight: 600 }}>Turnover</TableCell>
                            <TableCell sx={{ fontWeight: 600 }}>Contact</TableCell>
                            {isRM && <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {clients.length > 0 ? (
                            clients.map((client) => (
                                <TableRow key={client.id} hover>
                                    <TableCell>{client.name}</TableCell>
                                    <TableCell>{client.industry}</TableCell>
                                    <TableCell>${client.annualTurnover?.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Box>
                                            <Typography variant="body2" fontWeight="500">{client.primaryContactName}</Typography>
                                            <Typography variant="caption" color="text.secondary">{client.primaryContactEmail}</Typography>
                                        </Box>
                                    </TableCell>
                                    {isRM && (
                                        <TableCell>
                                            <Button
                                                size="small"
                                                startIcon={<EditIcon />}
                                                component={Link}
                                                to={`/dashboard/clients/edit/${client.id}`}
                                                sx={{ textTransform: 'none' }}
                                            >
                                                Edit
                                            </Button>
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                    <Typography color="text.secondary">No clients found.</Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};
export default ClientList;
