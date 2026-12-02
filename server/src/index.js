import dotenv from "dotenv";
import connectDatabase from "./config/database.js";
import app from "./app.js";
import seedDatabase from "./config/seed.js";

dotenv.config();
const port = Number(process.env.PORT) || 5000;

async function startServer() {
  await connectDatabase();
  await seedDatabase();
  app.listen(port, () => console.log(`I Land API running on port ${port}`));
}

startServer().catch((error) => {
  console.error("Unable to start the server:", error);
  process.exit(1);
});
