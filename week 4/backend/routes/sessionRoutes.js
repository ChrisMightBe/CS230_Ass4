const  express = require('express');
const router = express.Router();
const sessionController = require('../controllers/sessionController');

module.exports = (pool) => {
    router.get('/', (req, res) => {
        sessionController.getSessions(req, res, pool);
    });

    router.post('/', (req, res) => {
        sessionController.addSession(req, res, pool);
    });

    router.put('/:id', (req, res) => {
        sessionController.updateSession(req, res, pool);
    });

    router.delete('/:id', (req, res) => {
        sessionController.deleteSession(req, res, pool);
    });

    return router;
}