const app = require("./src/app");

const connectDatabase = require("./src/config/database");

require("dotenv").config();
const PORT = process.env.PORT || 3000;

connectDatabase()
  .then(() =>
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    })
  )
  .catch((error) => {
    console.error("Failed to connect to the database", error);
  });
