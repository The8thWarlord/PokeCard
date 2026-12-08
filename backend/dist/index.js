import express from "express";
import router from "./routes/routes.js";
const app = express();
app.use(express.static("public"));
const PORT = 3000;
app.use('/', router);
app.listen(PORT, () => {
    console.log(`App is listening on http://localhost:${PORT}`);
});
//# sourceMappingURL=index.js.map