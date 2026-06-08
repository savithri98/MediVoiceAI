const express = require('express');
const { getAppointments, bookAppointment, cancelAppointment, deleteAppointment, updateAppointment } = require('../controllers/appointmentController');
const { processVoiceRequest } = require('../controllers/voiceController');

const appointmentRouter = express.Router();
appointmentRouter.get('/', getAppointments);
appointmentRouter.post('/book', bookAppointment);
appointmentRouter.post('/cancel', cancelAppointment);
appointmentRouter.put('/:id', updateAppointment);
appointmentRouter.delete('/:id', deleteAppointment);

const voiceRouter = express.Router();
voiceRouter.post('/process', processVoiceRequest);

module.exports = { appointmentRouter, voiceRouter };
