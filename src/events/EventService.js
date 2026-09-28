const EventRepository = require("./EventRepository");
const EventService = {
  //all users can add event, as long as you are active
  AddEvent: async (req, res) => {
    try {
      if (!req.body.title) {
        return res.status(400).json({ message: "title not found" });
      }

      if (!req.body.description) {
        return res.status(400).json({ message: "description not found" });
      }
      if (!req.body.date) {
        return res.status(400).json({ message: "event date not found" });
      }

      if (!req.body.location) {
        return res.status(400).json({ message: "location not found" });
      }

      const Exist = await EventRepository.EventExist(
        req.user.id,
        req.body.title,
      );

      if (Exist) {
        return res.status(409).json({ message: "event exixted" });
      }

      EventRepository.create(
        req.body.title,
        req.body.description,
        req.body.date,
        req.body.location,
        req.user.id,
        new Date(),
      );

      return res.status(201).json({ message: "new event created" });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  },

  //all users can get their events, as long as they are active
  GetEevent: async (req, res) => {
    const eventData = await EventRepository.FindEivents(req.user.id);
    return res.status(200).json({ eventData });
  },

  //all users can cancel an event, as long as you are active
  CancellEvent: async (req, res) => {
    await EventRepository.Cancel(req.user.id, req.body.title);
    return res.status(200).json({
      message: "user with " + req.user.id + " " + req.body.title + "updated",
    });
  },

  //only admin can access this route
  GetAllUsers: async (req, res) => {
    return res.status(200).json({
      data: {
        name: req.user.name,
        users: await EventRepository.getAlluser(),
      },
    });
  },
};

module.exports = EventService;
