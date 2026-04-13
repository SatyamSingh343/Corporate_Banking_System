import React, { useEffect, useState } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Switch, Alert, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import userService from '../services/user.service';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        userService.getAllUsers().then(
            (response) => {
                setUsers(response.data);
            },
            (error) => {
                setError("Failed to fetch users");
            }
        );
    };

    const handleToggleStatus = (id, currentStatus) => {
        userService.updateUserStatus(id, !currentStatus).then(
            () => {
                loadUsers();
            },
            (error) => {
                setError("Failed to update status");
            }
        );
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">User Management</Typography>
                <Button variant="contained" component={Link} to="/dashboard/users/new">
                    Add User
                </Button>
            </Box>
            {error && <Alert severity="error">{error}</Alert>}
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Username</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.username}</TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell>{user.active ? "Active" : "Inactive"}</TableCell>
                                <TableCell>
                                    <Switch
                                        checked={user.active}
                                        onChange={() => handleToggleStatus(user.id, user.active)}
                                        inputProps={{ 'aria-label': 'controlled' }}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};
export default UserList;
