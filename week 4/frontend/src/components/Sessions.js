import React, { useEffect, useState } from 'react';
import { getSessions, deleteSession, addSession, updateSession, getClients, getTherapists } from '../api';

const Session = () => { 
    const [sessions, setSessions] = useState([]);
    const [newSession, setNewSession] = useState({
        therapist_id: "",
        client_id: "",
        session_notes: "",
        session_date: "",
        session_length: ""
    });
    const [editingSessionID, setEditingSessionID] = useState(null);

    const [clients, setClients] = useState([]); 
    const [therapists, setTherapists] = useState([]);

    useEffect(() => {
        fetchSessions();
        fetchClients();
        fetchTherapists();
    }, []);

    const fetchSessions = async () => {
        try {
            const response = await getSessions();
            setSessions(response.data);
        } catch (error) {
            console.error("Error fetching sessions:", error);
        }
    };

    const fetchClients = async () => {
        try {
            const response = await getClients();
            setClients(response.data); 
        } catch (error) {
            console.error("Error fetching clients:", error);
        }
    };

    const fetchTherapists = async () => {
        try {
            const response = await getTherapists();
            setTherapists(response.data);
        } catch (error) {
            console.error("Error fetching therapists:", error);
        }
    };

    const handleInputChange = (e) => {
        setNewSession({
            ...newSession,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingSessionID) {
                await updateSession(editingSessionID, newSession);
                setEditingSessionID(null);
            } else {
                await addSession(newSession);
            }
            setNewSession({
                therapist_id: "",
                client_id: "",
                session_notes: "",
                session_date: "",
                session_length: ""
            });
            fetchSessions();
        } catch (error) {
            console.error("Error adding/updating session:", error);
        }
    };

    const handleEdit = (session) => {
        setNewSession({
            therapist_id: session.therapist_id,
            client_id: session.client_id,
            session_notes: session.session_notes,
            session_date: session.session_date,
            session_length: session.session_length
        });
        setEditingSessionID(session.session_id);
    };

    const handleDelete = async (id) => {
        try {
            await deleteSession(id);
            fetchSessions();
        } catch (error) {
            console.error("Error deleting session:", error);
        }
    };

    return (
        <div className="container">
            <h1>Sessions</h1>
            <form onSubmit={handleSubmit}>
                <select name="therapist_id" value={newSession.therapist_id} onChange={handleInputChange} required>
                    <option value="">Select Therapist</option>
                    {therapists.map((therapist) => (
                        <option key={therapist.therapist_id} value={therapist.therapist_id}>
                            {therapist.name}
                        </option>
                    ))}
                </select>
                <select name="client_id" value={newSession.client_id} onChange={handleInputChange} required>
                    <option value="">Select Client</option>
                    {clients.map((client) => ( 
                        <option key={client.client_id} value={client.client_id}>
                            {client.name}
                        </option>
                    ))}
                </select>   
                <input type="text" name="session_notes" value={newSession.session_notes} onChange={handleInputChange} placeholder="Session Notes" required />
                <input type="date" name="session_date" value={newSession.session_date} onChange={handleInputChange} required />
                <input type="number" name="session_length" value={newSession.session_length} onChange={handleInputChange} placeholder="Session Length (minutes)" required />
                <button type="submit">{editingSessionID ? "Update Session" : "Add Session"}</button>
            </form>
            <table>
                <thead>
                    <tr>
                        <th>Therapist Name</th>
                        <th>Client Name</th>
                        <th>Session Notes</th>
                        <th>Session Date</th>
                        <th>Session Length</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sessions.map(session => {
                        
                        const therapist = therapists.find(t => t.therapist_id === session.therapist_id);
                        const client = clients.find(c => c.client_id === session.client_id);

                        
                        const formattedDate = new Date(session.session_date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric"
                        });

                        
                        const truncatedNotes = session.session_notes.length > 50
                            ? session.session_notes.substring(0, 50) + "..."
                            : session.session_notes;

                        return (
                            <tr key={session.session_id}>
                                <td>{therapist ? therapist.name : "Unknown Therapist"}</td>
                                <td>{client ? client.name : "Unknown Client"}</td>
                                <td title={session.session_notes}>{truncatedNotes}</td>
                                <td>{formattedDate}</td>
                                <td>{session.session_length}</td>
                                <td>
                                    <button onClick={() => handleEdit(session)}>Edit</button>
                                    <button onClick={() => handleDelete(session.session_id)}>Delete</button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default Session;