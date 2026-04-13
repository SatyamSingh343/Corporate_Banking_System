import React, { useEffect, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress,
    Box,
    Typography
} from '@mui/material';
import userService from '../services/user.service';
import creditService from '../services/credit.service';

const AnalystAssignModal = ({ open, onClose, requestId, onAssigned }) => {
    const [analysts, setAnalysts] = useState([]);
    const [selectedAnalyst, setSelectedAnalyst] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            setLoading(true);
            userService.getUsersByRole('ANALYST')
                .then((response) => {
                    setAnalysts(response.data);
                    setLoading(false);
                })
                .catch((error) => {
                    console.error("Failed to fetch analysts", error);
                    setLoading(false);
                });
        }
    }, [open]);

    const handleAssign = () => {
        if (!selectedAnalyst) return;
        setSubmitting(true);
        creditService.assignAnalyst(requestId, selectedAnalyst)
            .then(() => {
                setSubmitting(false);
                onAssigned();
                onClose();
            })
            .catch((error) => {
                console.error("Failed to assign analyst", error);
                setSubmitting(false);
            });
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle>Assign Analyst</DialogTitle>
            <DialogContent>
                <Box sx={{ mt: 1 }}>
                    {loading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                            <CircularProgress size={24} />
                        </Box>
                    ) : analysts.length > 0 ? (
                        <FormControl fullWidth>
                            <InputLabel id="analyst-select-label">Select Analyst</InputLabel>
                            <Select
                                labelId="analyst-select-label"
                                value={selectedAnalyst}
                                label="Select Analyst"
                                onChange={(e) => setSelectedAnalyst(e.target.value)}
                                MenuProps={{ disablePortal: true }}
                            >
                                {analysts.map((analyst) => (
                                    <MenuItem key={analyst.id} value={analyst.id}>
                                        {analyst.username}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    ) : (
                        <Typography variant="body2" color="textSecondary">
                            No analysts found.
                        </Typography>
                    )}
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={submitting}>Cancel</Button>
                <Button
                    onClick={handleAssign}
                    variant="contained"
                    color="primary"
                    disabled={!selectedAnalyst || submitting}
                >
                    {submitting ? <CircularProgress size={20} color="inherit" /> : 'Assign'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AnalystAssignModal;
