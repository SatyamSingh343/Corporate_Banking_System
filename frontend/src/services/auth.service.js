import api from './api';

const login = (username, password) => {
    return api.post('/auth/login', {
        username,
        password,
    })
        .then((response) => {
            if (response.data.token) {
                localStorage.setItem('user', JSON.stringify(response.data));
            }
            return response.data;
        });
};

const logout = () => {
    localStorage.removeItem('user');
};

const register = (username, password, roles) => {
    // Admin only registration usually, but we implement the call.
    return api.post('/auth/register', { // Actually implementation calls this /auth/register but checks Admin
        username,
        password,
        roles
    });
};

const authService = {
    login,
    logout,
    register,
};

export default authService;
