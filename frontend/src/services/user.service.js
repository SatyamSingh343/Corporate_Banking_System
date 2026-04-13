import api from './api';

const getAllUsers = () => {
    return api.get('/admin/users');
};

const updateUserStatus = (id, active) => {
    return api.put(`/admin/users/${id}/status`, null, {
        params: { active }
    });
};

const getUsersByRole = (role) => {
    return api.get(`/admin/users/role/${role}`);
};

const userService = {
    getAllUsers,
    updateUserStatus,
    getUsersByRole
};

export default userService;
