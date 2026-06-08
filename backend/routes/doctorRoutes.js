const express = require('express');
const { getDoctors, getSpecialties, getAvailability, addDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');

const router = express.Router();

router.get('/', getDoctors);
router.get('/specialties', getSpecialties);
router.get('/availability', getAvailability);
router.post('/', addDoctor);
router.put('/:id', updateDoctor);
router.delete('/:id', deleteDoctor);

module.exports = router;
