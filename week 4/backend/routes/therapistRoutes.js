const express = require('express');
const router = express.Router();
const therapistController = require('../controllers/therapistController');

module.exports = (pool) => {
    router.get('/', (req, res) => 
        therapistController.getTherapists(req, res, pool)
    );

    router.post('/', (req, res) => 
        therapistController.addTherapist(req, res, pool)
    );

    router.put('/:id', (req, res) => 
        therapistController.updateTherapist(req, res, pool)
    );

    router.delete('/:id', (req, res) => 
        therapistController.deleteTherapist(req, res, pool)
    );

    return router;
}