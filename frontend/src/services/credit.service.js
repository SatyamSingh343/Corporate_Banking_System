import api from './api';

const getRequests = () => {
    return api.get('/credit-requests');
};

const createRequest = (requestData) => {
    return api.post('/credit-requests', requestData);
};

const getRequestById = (id) => {
    return api.get(`/credit-requests/${id}`);
};

const assignAnalyst = (id, analystId) => {
    return api.put(`/credit-requests/${id}/assign`, { analystId });
};

const updateRequestStatus = (id, status, remarks) => {
    return api.put(`/credit-requests/${id}`, { status, remarks });
};

const creditService = {
    getRequests,
    createRequest,
    getRequestById,
    updateRequestStatus,
    assignAnalyst
};

export default creditService;
