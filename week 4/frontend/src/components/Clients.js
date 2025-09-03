import React , { useEffect, useState } from 'react';
import { getClients, deleteClient, addClient, updateClient } from '../api';

const Clients = () => {
    const [clients, setClients] = useState([]);
    const [newClient, setNewClient] = useState({
        name: "",
        email: "",
        phone_number: "",
        appointment_regularity: ""
    });
    const [editingClientID, setEditingClientID] = useState(null);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await getClients();
            setClients(response.data);
        } catch (error) {
            console.error("Error fetching clients:", error);
        }
    };

    const handleInputChange = (e) => {
        setNewClient({
            ...newClient,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingClientID) {
                await updateClient(editingClientID, newClient);
                setEditingClientID(null);
            } else {
                await addClient(newClient);
            }
            setNewClient({
                name: "",
                email: "",
                phone_number: "",
                appointment_regularity: ""
            });
            fetchClients();
        } catch (error) {
            console.error("Error adding/updating client:", error);
        }
    };

    const handleEdit = (client) => {
        setNewClient({
            name: client.name,
            email: client.email,
            phone_number: client.phone_number,
            appointment_regularity: client.appointment_regularity
        });
        setEditingClientID(client.client_id);
    };

    const handleDelete = async (id) => {
        try {
            await deleteClient(id);
            fetchClients();
        } catch (error) {
            console.error("Error deleting client:", error);
        }
    };

    return (
        <div>
            <h1>Clients</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" value={newClient.name} onChange={handleInputChange} placeholder="Name" required />
                <input type="email" name="email" value={newClient.email} onChange={handleInputChange} placeholder="Email" required />
                <input type="text" name="phone_number" value={newClient.phone_number} onChange={handleInputChange} placeholder="Phone Number" required />
                <select name="appointment_regularity" value={newClient.appointment_regularity} onChange={handleInputChange} required>
                    <option value = "">Select Appointment Regularity</option>
                    <option value = "WEEKLY">WEEKLY</option>
                    <option value = "MONTHLY">MONTHLY</option>
                </select>
                <button type="submit">{editingClientID ? "Update Client" : "Add Client"}</button>
            </form>
            <ul>
                {clients.map(client => (
                    <li key={client.client_id}>
                        {client.name} - {client.email}
                        <button onClick={() => handleEdit(client)}>Edit</button>
                        <button onClick={() => handleDelete(client.client_id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>

    );
};

export default Clients;