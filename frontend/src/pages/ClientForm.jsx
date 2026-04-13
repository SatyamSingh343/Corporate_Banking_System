import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
    Checkbox,
    FormControlLabel,
    CircularProgress
} from '@mui/material';
import clientService from '../services/client.service';

const schema = Yup.object().shape({
    name: Yup.string().required('Company Name is required'),
    industry: Yup.string().required('Industry is required'),
    address: Yup.string().required('Address is required'),
    primaryContactName: Yup.string().required('Contact Name is required'),
    primaryContactEmail: Yup.string().email('Invalid email').required('Email is required'),
    primaryContactPhone: Yup.string().required('Phone is required'),
    annualTurnover: Yup.number().positive('Must be positive').required('Turnover is required'),
    documentsSubmitted: Yup.boolean()
});

const ClientForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, setValue, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    useEffect(() => {
        if (isEditMode) {
            setLoading(true);
            clientService.getClientById(id).then(
                (response) => {
                    const fields = ['name', 'industry', 'address', 'primaryContactName', 'primaryContactEmail', 'primaryContactPhone', 'annualTurnover', 'documentsSubmitted'];
                    fields.forEach(field => setValue(field, response.data[field]));
                    setLoading(false);
                },
                (error) => {
                    setMessage("Failed to load client details");
                    setLoading(false);
                }
            );
        }
    }, [id, isEditMode, setValue]);

    const onSubmit = (data) => {
        setMessage("");
        const apiCall = isEditMode
            ? clientService.updateClient(id, data)
            : clientService.createClient(data);

        apiCall.then(
            () => {
                navigate('/dashboard/clients');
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

    if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>;

    return (
        <Paper sx={{ p: 3, maxWidth: 600, margin: 'auto' }}>
            <Typography variant="h6" gutterBottom>{isEditMode ? 'Update Client' : 'Onboard New Client'}</Typography>
            {message && <Alert severity="error">{message}</Alert>}
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <TextField margin="normal" fullWidth label="Company Name" {...register('name')} error={!!errors.name} helperText={errors.name?.message} />
                <TextField margin="normal" fullWidth label="Industry" {...register('industry')} error={!!errors.industry} helperText={errors.industry?.message} />
                <TextField margin="normal" fullWidth label="Address" {...register('address')} error={!!errors.address} helperText={errors.address?.message} />
                <TextField margin="normal" fullWidth label="Contact Name" {...register('primaryContactName')} error={!!errors.primaryContactName} helperText={errors.primaryContactName?.message} />
                <TextField margin="normal" fullWidth label="Contact Email" {...register('primaryContactEmail')} error={!!errors.primaryContactEmail} helperText={errors.primaryContactEmail?.message} />
                <TextField margin="normal" fullWidth label="Contact Phone" {...register('primaryContactPhone')} error={!!errors.primaryContactPhone} helperText={errors.primaryContactPhone?.message} />
                <TextField margin="normal" fullWidth label="Annual Turnover" type="number" {...register('annualTurnover')} error={!!errors.annualTurnover} helperText={errors.annualTurnover?.message} />

                <FormControlLabel
                    control={<Checkbox {...register('documentsSubmitted')} defaultChecked={false} />}
                    label="All Documents Submitted"
                />

                <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
                    {isEditMode ? 'Update' : 'Submit'}
                </Button>
            </Box>
        </Paper>
    );
};

export default ClientForm;
