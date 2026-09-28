const pool = require("../configuration/connection");


// this file contain the querys to the database 
const EventRepository = {

  //creating new user
  create: async (title, description, date, location, user_id, newDate) => {
    await pool.query(
      "INSERT INTO events (title, description, user_id, created_at, event_date, location, status ) VALUES (?,?,?,?,?,?,?)",
      [title, description, user_id, newDate, date, location, "confirm"],
    );
  },

  //checking if user existed
  EventExist: async (user_id, title) => {
    const [row] = await pool.query(
      "SELECT user_id, title FROM events WHERE user_id = ? AND title = ?",
      [user_id, title],
    );

    if (row.length > 0) {
      return true;
    }

    return false;
  },

  //finding all events per user ====> each user can access only their events
  FindEivents: async (id) => {
    const [events] = await pool.query(
      "SELECT id, user_id, title, description, created_at, event_date, location FROM events WHERE user_id = ?",
      [id],
    );
    return events;
  },

  Cancel: async (id, title) => {
    await pool.query(
      "UPDATE events SET status = 'cancel' WHERE user_id = ? AND title = ?",
      [id, title],
    );
  },


  //getting all the system users
  getAlluser: async () => {
    const [rows] = await pool.query(
      "SELECT id, name, email, status FROM users",
    );
    return rows;
  },
};

module.exports = EventRepository;
