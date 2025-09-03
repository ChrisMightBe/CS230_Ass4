const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

module.exports = (pool) => {
    router.get('/', (req, res) => clientController.getClients(req, res, pool));
    router.post('/', (req, res) => clientController.addClient(req, res, pool)); 
    router.put('/:id', (req, res) => clientController.updateClient(req, res, pool));
    router.delete('/:id', (req, res) => clientController.deleteClient(req, res, pool));
    return router;
}