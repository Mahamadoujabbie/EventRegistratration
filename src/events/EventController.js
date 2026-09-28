const EventService = require("./EventService");

const EventController = {
  //add event route
  Add: async (req, res) => {
    return await EventService.AddEvent(req, res);
  },

  //view event route
  Get: async (req, res) => {
    return await EventService.GetEevent(req, res);
  },

  //cancell event route
  Cancel: async (req, res) => {
    return await EventService.CancellEvent(req, res);
  },

  //getting all users, ====> only admins
  users: async (req, res) => {
    return await EventService.GetAllUsers(req, res);
  },
};

module.exports = EventController;
