import axios from "axios";

const API_URL = "http://localhost:3001/api";

// Therapist CRUD
export const getTherapists = async () => {
    return await axios.get(`${API_URL}/therapists`);
};
export const addTherapist = async (therapist) => {
    return await axios.post(`${API_URL}/therapists`, therapist);
};
export const updateTherapist = async (id, therapist) => {
    return await axios.put(`${API_URL}/therapists/${id}`, therapist); 
};
export const deleteTherapist = async (id) => {
    return await axios.delete(`${API_URL}/therapists/${id}`);
};

// Client CRUD
export const getClients = async () => {
    return await axios.get(`${API_URL}/clients`);
};
export const addClient = async (client) => {
    return await axios.post(`${API_URL}/clients`, client);
};
export const updateClient = async (id, client) => {
    return await axios.put(`${API_URL}/clients/${id}`, client); 
};
export const deleteClient = async (id) => {
    return await axios.delete(`${API_URL}/clients/${id}`);
};

// Session CRUD
export const getSessions = async () => {
    return await axios.get(`${API_URL}/sessions`);
};
export const addSession = async (session) => {
    return await axios.post(`${API_URL}/sessions`, session);
};
export const updateSession = async (id, session) => {
    return await axios.put(`${API_URL}/sessions/${id}`, session); 
};
export const deleteSession = async (id) => {
    return await axios.delete(`${API_URL}/sessions/${id}`);
};