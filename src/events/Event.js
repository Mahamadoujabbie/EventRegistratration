const pool = require("../configuration/connection");


//this table is only created if the db does not have the table

//note: this is important for deployment and data migrations, so that you don't have have re-write the queries again and again
const EventTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(100) NOT NULL,
        description TEXT,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        event_date DATE NOT NULL,
        location VARCHAR(100) NOT NULL,
        status  VARCHAR(100) NOT NULL,

        CONSTRAINT fk_events_user
          FOREIGN KEY (user_id)
          REFERENCES users(id)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      );
    `);
  } catch (error) {
    console.error("Error creating events table:", error);
  }
};

module.exports = EventTable;
