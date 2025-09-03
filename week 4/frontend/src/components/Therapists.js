import React, { useEffect, useState } from 'react';
import { getTherapists, deleteTherapist, addTherapist, updateTherapist } from '../api';

const Therapists = () => {
    const [therapists, setTherapists] = useState([]);
    const [newTherapist, setNewTherapist] = useState({
        title: "",
        name: "",
        email: "",
        location: "",
        years_of_practice: "",
        availability: ""
    });
    const [editingTherapistID, setEditingTherapistID] = useState(null);

    useEffect(() => {
        fetchTherapists();
    }, []);

    const fetchTherapists = async () => {
        try {
            const response = await getTherapists();
            setTherapists(response.data);
        } catch (error) {
            console.error("Error fetching therapists:", error);
        }
    };

    const handleInputChange = (e) => {
        setNewTherapist({
            ...newTherapist,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingTherapistID) {
                await updateTherapist(editingTherapistID, newTherapist);
                setEditingTherapistID(null);
            } else {
                await addTherapist(newTherapist);
            }
            setNewTherapist({
                title: "",
                name: "",
                email: "",
                location: "",
                years_of_practice: "",
                availability: ""
            });
            fetchTherapists();
        } catch (error) {
            console.error("Error adding/updating therapist:", error);
        }
    };

    const handleEdit = (therapist) => {
        setNewTherapist({
            title: therapist.title,
            name: therapist.name,
            email: therapist.email,
            location: therapist.location,
            years_of_practice: therapist.years_of_practice,
            availability: therapist.availability
        });
        setEditingTherapistID(therapist.therapist_id);
    };

    const handleDelete = async (id) => {
        try {
            await deleteTherapist(id);
            fetchTherapists();
        } catch (error) {
            console.error("Error deleting therapist:", error);
        }
    };

    return (
        <div>
            <h1>Therapists</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" value={newTherapist.title} onChange={handleInputChange} placeholder="Title" required />
                <input type="text" name="name" value={newTherapist.name} onChange={handleInputChange} placeholder="Name" required />
                <input type="email" name="email" value={newTherapist.email} onChange={handleInputChange} placeholder="Email" required />
                <input type="text" name="location" value={newTherapist.location} onChange={handleInputChange} placeholder="Location" required />
                <input type="number" name="years_of_practice" value={newTherapist.years_of_practice} onChange={handleInputChange} placeholder="Years of Practice" required />
                <select name="availability" value={newTherapist.availability} onChange={handleInputChange} required>
                    <option value="">Select Availability</option>
                    <option value="TAKING CLIENTS">TAKING CLIENTS</option>
                    <option value="NOT TAKING CLIENTS">NOT TAKING CLIENTS</option>
                </select>
                <button type="submit">{editingTherapistID ? "Update Therapist" : "Add Therapist"}</button>
            </form>
            <h2>Therapist List</h2>
            <ul>
                {therapists.map(therapist => (
                    <li key={therapist.therapist_id}>
                        {therapist.name}
                        <button onClick={() => handleEdit(therapist)}>Edit</button>
                        <button onClick={() => handleDelete(therapist.therapist_id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Therapists;