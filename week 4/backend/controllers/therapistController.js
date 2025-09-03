const util = require('util');

exports.getTherapists = async (req, res, pool) => {
    try {
        pool.query = util.promisify(pool.query);
        const therapists = await pool.query("SELECT * FROM Therapists");
        res.json(therapists);
    }
    catch (error) {
        console.error("Error fetching therapists:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.addTherapist = async (req, res, pool) => {
    try {
        const { title, name, email, location, years_of_practice, availability} = req.body;
        console.log("Received data:", req.body);

        pool.query = util.promisify(pool.query);
        const result = await pool.query(
            "INSERT INTO Therapists ( title, name, email, location, years_of_practice, availability) VALUES (?, ?, ?, ?, ?, ?)", 
            [ title, name, email, location, years_of_practice, availability]
        );
        res.json({ message: "Therapist added successfully", therapist_id: result.insertId });
    }
    catch (error) {
        console.error("Error adding therapist:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.updateTherapist = async (req, res, pool) => {
    try {
        const { id } = req.params;
        const { title, name, email, location, years_of_practice, availability } = req.body;

        pool.query = util.promisify(pool.query);
        const result = await pool.query(
            "UPDATE Therapists SET title = ?, name = ?, email = ?, location = ?, years_of_practice = ?, availability = ? WHERE therapist_id = ?",
            [title, name, email, location, years_of_practice, availability, id]
        );
        res.json({ message: "Therapist updated successfully" });
    }
    catch (error) {
        console.error("Error updating therapist:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.deleteTherapist = async (req, res, pool) => {
    try {
        const { id } = req.params;

        pool.query = util.promisify(pool.query);
        const result = await pool.query("DELETE FROM Therapists WHERE therapist_id = ?", [id]);
        res.json({ message: "Therapist deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting therapist:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}