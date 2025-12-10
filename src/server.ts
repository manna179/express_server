import app from "./app";
import config from "./config";
import initDB from "./config/db";
const port = config.port;
const startServer = async () => {
  try {
    await initDB(); // <---- IMPORTANT
    console.log("Database initialized!");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to initialize DB:", error);
    process.exit(1);
  }
};

startServer();
