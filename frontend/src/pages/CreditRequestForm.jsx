import React, { useState, useEffect } from 'react';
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
import creditService from '../services/credit.service';
import clientService from '../services/client.service';

const schema = Yup.object().shape({
    clientId: Yup.string().required('Client is required'),
    amount: Yup.number().positive('Must be positive').required('Amount is required'),
    tenure: Yup.number().positive('Must be positive').integer().required('Tenure is required'),
    purpose: Yup.string().required('Purpose is required'),
});

const CreditRequestForm = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [clients, setClients] = useState([]);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    useEffect(() => {
        clientService.getClients().then(
            (response) => {
                setClients(response.data);
            },
            () => {
                setMessage("Failed to load clients");
            }
        );
    }, []);

    const onSubmit = (data) => {
        setMessage("");
        creditService.createRequest(data).then(
            () => {
                navigate('/dashboard/requests');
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
            <Typography variant="h6" gutterBottom>New Credit Request</Typography>
            {message && <Alert severity="error">{message}</Alert>}
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <FormControl fullWidth margin="normal" error={!!errors.clientId}>
                    <InputLabel id="client-select-label">Select Client</InputLabel>
                    <Select
                        labelId="client-select-label"
                        label="Select Client"
                        defaultValue=""
                        {...register('clientId')}
                    >
                        {clients.map((client) => (
                            <MenuItem key={client.id} value={client.id}>
                                {client.name} (Turnover: ${client.annualTurnover?.toLocaleString()})
                            </MenuItem>
                        ))}
                    </Select>
                    {errors.clientId && <FormHelperText>{errors.clientId.message}</FormHelperText>}
                </FormControl>

                <TextField margin="normal" fullWidth label="Amount" type="number" {...register('amount')} error={!!errors.amount} helperText={errors.amount?.message} />
                <TextField margin="normal" fullWidth label="Tenure (Months)" type="number" {...register('tenure')} error={!!errors.tenure} helperText={errors.tenure?.message} />
                <TextField margin="normal" fullWidth label="Purpose" {...register('purpose')} error={!!errors.purpose} helperText={errors.purpose?.message} />

                <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
                    Submit
                </Button>
            </Box>
        </Paper>
    );
};

export default CreditRequestForm;
