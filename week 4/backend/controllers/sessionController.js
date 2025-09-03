const  util = require('util');

exports.getSessions = async (req, res, pool) => {
    try {
        pool.query = util.promisify(pool.query);
        const sessions = await pool.query("SELECT * FROM Sessions");
        res.json(sessions);
    }
    catch (error) {
        console.error("Error fetching sessions:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.addSession = async (req, res, pool) => {
    try {
        const{therapist_id, client_id, session_notes, session_date, session_length} = req.body;
        const result = await pool.query(
            "INSERT INTO Sessions (therapist_id, client_id, session_notes, session_date, session_length) VALUES (?, ?, ?, ?, ?)",
            [therapist_id, client_id, session_notes, session_date, session_length]
        );
        res.json({ message: "Session added successfully", session_id: result.insertId });

    }
    catch (error) {
        console.error("Error adding session:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.updateSession = async (req, res, pool) => {
    try {
        const { id } = req.params;
        const { therapist_id, client_id, session_notes, session_date, session_length } = req.body;

        pool.query = util.promisify(pool.query);
        const result = await pool.query(
            "UPDATE Sessions SET therapist_id = ?, client_id = ?, session_notes = ?, session_date = ?, session_length = ? WHERE session_id = ?",
            [therapist_id, client_id, session_notes, session_date, session_length, id]
        );
        res.json({ message: "Session updated successfully" });
    }
    catch (error) {
        console.error("Error updating session:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.deleteSession = async (req, res, pool) => {
    try {
        const { id } = req.params;

        pool.query = util.promisify(pool.query);
        const result = await pool.query("DELETE FROM Sessions WHERE session_id = ?", [id]);
        res.json({ message: "Session deleted successfully" });
    }
    catch (error) {
        console.error("Error deleting session:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};