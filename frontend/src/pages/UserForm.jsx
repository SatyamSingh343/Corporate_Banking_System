import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import {
    Box,
    Button,
    TextField,
    Typography,
    Paper,
    Alert,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    FormHelperText
} from '@mui/material';
import authService from '../services/auth.service';

const schema = Yup.object().shape({
    username: Yup.string().required('Username is required').min(3, 'Must be at least 3 characters'),
    password: Yup.string().required('Password is required').min(6, 'Must be at least 6 characters'),
    role: Yup.string().required('Role is required'),
});

const UserForm = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {
        setMessage("");
        
        authService.register(data.username, data.password, [data.role]).then(
            () => {
                navigate('/dashboard/users');
            },
            (error) => {
                const resMessage =
                    (error.response &&
                        error.response.data &&
                        error.response.data.message) ||
                    error.message ||
                    error.toString();
                setMessage(resMessage);
            }
        );
    };

    return (
        <Paper sx={{ p: 3, maxWidth: 600, margin: 'auto' }}>
            <Typography variant="h6" gutterBottom>Add New User</Typography>
            {message && <Alert severity="error">{message}</Alert>}
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <TextField
                    margin="normal"
                    fullWidth
                    label="Username"
                    {...register('username')}
                    error={!!errors.username}
                    helperText={errors.username?.message}
                />

                <TextField
                    margin="normal"
                    fullWidth
                    label="Password"
                    type="password"
                    {...register('password')}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                />

                <FormControl fullWidth margin="normal" error={!!errors.role}>
                    <InputLabel id="role-select-label">Role</InputLabel>
                    <Select
                        labelId="role-select-label"
                        label="Role"
                        defaultValue=""
                        {...register('role')}
                    >
                        <MenuItem value="admin">Admin</MenuItem>
                        <MenuItem value="analyst">Analyst</MenuItem>
                        <MenuItem value="rm">Relationship Manager</MenuItem>
                    </Select>
                    {errors.role && <FormHelperText>{errors.role.message}</FormHelperText>}
                </FormControl>

                <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
                    Create User
                </Button>
            </Box>
        </Paper>
    );
};

export default UserForm;
