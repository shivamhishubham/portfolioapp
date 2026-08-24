import dotenv from "dotenv";
import app from "./index";

dotenv.config({path:".env"});

const PORT = process.env.PORT || 5000;

console.log("app is runing")

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});