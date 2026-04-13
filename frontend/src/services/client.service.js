import api from './api';

const getClients = () => {
    return api.get('/clients');
};

const createClient = (clientData) => {
    return api.post('/rm/clients', clientData);
};

const getClientById = (id) => {
    return api.get(`/clients/${id}`);
};

const updateClient = (id, clientData) => {
    return api.put(`/rm/clients/${id}`, clientData);
};

const searchClients = (query) => {
    return api.get(`/rm/clients/search?query=${query}`);
};

const clientService = {
    getClients,
    createClient,
    getClientById,
    updateClient,
    searchClients
};

export default clientService;
