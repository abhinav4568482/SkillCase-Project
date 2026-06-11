import api from './axios';

export function loginUser(credentials) {
  return api.post('/auth/login', credentials).then((res) => res.data);
}

export function registerUser(data) {
  return api.post('/auth/register', data).then((res) => res.data);
}

export function fetchCurrentUser() {
  return api.get('/auth/me').then((res) => res.data);
}
