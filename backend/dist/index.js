import express from "express";
import path from 'node:path';
import { fileURLToPath } from "node:url";
import cardRouter from "./routes/cardRoutes.js";
import userRouter from "./routes/userRoutes.js";
import cors from "cors";
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log(__dirname);
app.use("/cards", express.static(__dirname + "/public/cards"));
app.use("/api", cardRouter);
app.use("/user", userRouter);
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map