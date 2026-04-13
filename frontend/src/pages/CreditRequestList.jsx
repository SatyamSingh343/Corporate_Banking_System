import React, { useEffect, useState } from 'react';
import {
    Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Button, Box, Chip, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Divider
} from '@mui/material';
import { Link } from 'react-router-dom';
import creditService from '../services/credit.service';
import { useSelector } from 'react-redux';
import AnalystAssignModal from '../components/AnalystAssignModal';

const CreditRequestList = () => {
    const [requests, setRequests] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [remarks, setRemarks] = useState("");
    const [assignModalOpen, setAssignModalOpen] = useState(false);
    const [requestToAssign, setRequestToAssign] = useState(null);

    const { user } = useSelector((state) => state.auth);
    const isRM = user?.roles?.includes('ROLE_RELATIONSHIP_MANAGER');
    const isAnalyst = user?.roles?.includes('ROLE_ANALYST');
    const isAdmin = user?.roles?.includes('ROLE_ADMIN');

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = () => {
        creditService.getRequests().then(
            (response) => {
                setRequests(response.data);
            },
            (error) => {
                console.error("Failed");
            }
        );
    };

    const handleReviewClick = (request) => {
        setSelectedRequest(request);
        setRemarks(""); // Reset remarks
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedRequest(null);
    };

    const handleAssignClick = (request) => {
        setRequestToAssign(request);
        setAssignModalOpen(true);
    };

    const handleSubmitDecision = (status) => {
        if (!selectedRequest) return;

        creditService.updateRequestStatus(selectedRequest.id, status, remarks).then(() => {
            loadRequests();
            handleClose();
        });
    };

    return (
        <Paper sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Credit Requests</Typography>
                {isRM && (
                    <Button variant="contained" component={Link} to="/dashboard/requests/new">
                        New Request
                    </Button>
                )}
            </Box>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Client</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Tenure</TableCell>
                            <TableCell>Purpose</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Analyst</TableCell>
                            {(isAnalyst || isAdmin) && <TableCell>Actions</TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {requests.map((req) => (
                            <TableRow key={req.id}>
                                <TableCell>
                                    <Box>
                                        <Typography variant="body2" fontWeight="bold">{req.clientName || req.clientId}</Typography>
                                        <Typography variant="caption" color="textSecondary">ID: {req.clientId}</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>{req.amount}</TableCell>
                                <TableCell>{req.tenure} months</TableCell>
                                <TableCell>{req.purpose}</TableCell>
                                <TableCell>
                                    <Chip label={req.status} color={req.status === 'APPROVED' ? 'success' : req.status === 'REJECTED' ? 'error' : 'default'} />
                                </TableCell>
                                <TableCell>{req.assignedAnalystId ? (req.assignedAnalystId === user.id ? "Me" : req.assignedAnalystId) : "Unassigned"}</TableCell>
                                {isAnalyst && (
                                    <TableCell>
                                        {/* Show Review button if assigned to me OR (optional) if unassigned and I can claim it? For now assummed assigned. */}
                                        {req.assignedAnalystId === user.id && (
                                            <Button variant="outlined" size="small" onClick={() => handleReviewClick(req)}>
                                                Review
                                            </Button>
                                        )}
                                    </TableCell>
                                )}
                                {isAdmin && (
                                    <TableCell>
                                        <Button variant="outlined" size="small" onClick={() => handleAssignClick(req)}>
                                            Assign
                                        </Button>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Review Dialog */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Review Credit Request</DialogTitle>
                <DialogContent>
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle2" gutterBottom><b>Client:</b> {selectedRequest?.clientName}</Typography>
                        <Typography variant="subtitle2" gutterBottom><b>Amount:</b> {selectedRequest?.amount}</Typography>
                        <Typography variant="subtitle2" gutterBottom><b>Purpose:</b> {selectedRequest?.purpose}</Typography>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="h6" sx={{ fontSize: '1rem', mb: 1 }}>Decision History</Typography>
                        {selectedRequest?.history && selectedRequest.history.length > 0 ? (
                            <Box sx={{ mb: 2, maxHeight: 200, overflow: 'auto' }}>
                                {selectedRequest.history.map((h, idx) => (
                                    <Box key={idx} sx={{
                                        p: 1.5,
                                        mb: 1,
                                        borderRadius: 1,
                                        bgcolor: 'rgba(0,0,0,0.03)',
                                        borderLeft: `4px solid ${h.status === 'APPROVED' ? '#4caf50' : '#f44336'}`
                                    }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                            <Chip size="small" label={h.status} color={h.status === 'APPROVED' ? 'success' : 'error'} />
                                            <Typography variant="caption" color="textSecondary">
                                                {new Date(h.timestamp).toLocaleString()}
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>Remarks: {h.remarks || 'No remarks'}</Typography>
                                    </Box>
                                ))}
                            </Box>
                        ) : (
                            <Typography variant="body2" color="textSecondary" sx={{ mb: 2, fontStyle: 'italic' }}>No history available yet.</Typography>
                        )}

                        <TextField
                            autoFocus
                            margin="dense"
                            label="New Remarks / Comments"
                            fullWidth
                            multiline
                            rows={3}
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={() => handleSubmitDecision('REJECTED')} color="error">Reject</Button>
                    <Button onClick={() => handleSubmitDecision('APPROVED')} color="success" variant="contained">Approve</Button>
                </DialogActions>
            </Dialog>

            <AnalystAssignModal
                open={assignModalOpen}
                onClose={() => setAssignModalOpen(false)}
                requestId={requestToAssign?.id}
                onAssigned={loadRequests}
            />
        </Paper>
    );
};
export default CreditRequestList;
