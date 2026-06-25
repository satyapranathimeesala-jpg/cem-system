const Event = require("../models/Event");

// Create event
exports.createEvent = async (req, res) => {
  const event = await Event.create(req.body);
  res.json(event);
};

// Get all events
exports.getEvents = async (req, res) => {
  const events = await Event.find();
  res.json(events);
};