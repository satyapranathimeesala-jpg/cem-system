const Registration = require("../models/Registration");

// Register for event
exports.registerEvent = async (req, res) => {
  const reg = await Registration.create(req.body);
  res.json(reg);
};