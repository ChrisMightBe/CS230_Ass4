const util = require("util");

exports.getClients = async (req, res, pool) => {
    try {
        pool.query = util.promisify(pool.query);
        const clients = await pool.query("SELECT * FROM Clients");
        res.json(clients);
    } catch (error) {
        console.error("Error fetching clients:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.addClient = async (req, res, pool) => {
    try {
        const{name, email, phone_number, appointment_regularity} = req.body;
        const result = await pool.query(
            "INSERT INTO Clients (name, email, phone_number, appointment_regularity) VALUES (?, ?, ?, ?)",
            [name, email, phone_number, appointment_regularity]
        );
        res.json({ message: "Client added successfully", client_id: result.insertId });
    }
    catch (error) {
        console.error("Error adding client:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.updateClient = async (req, res, pool) => {
    try {
        const { id } = req.params;
        const { name, email, phone_number, appointment_regularity } = req.body;

        pool.query = util.promisify(pool.query);
        const result = await pool.query(
            "UPDATE Clients SET name = ?, email = ?, phone_number = ?, appointment_regularity = ? WHERE client_id = ?",
            [name, email, phone_number, appointment_regularity, id]
        );
        res.json({ message: "Client updated successfully" });
    } catch (error) {
        console.error("Error updating client:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

exports.deleteClient = async (req, res, pool) => {
    try {
        const { id } = req.params;

        pool.query = util.promisify(pool.query);
        const result = await pool.query("DELETE FROM Clients WHERE client_id = ?", [id]);
        res.json({ message: "Client deleted successfully" });
    } catch (error) {
        console.error("Error deleting client:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};