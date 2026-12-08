import { Router } from "express";
import path, { dirname } from "path";
const currentDir = import.meta.dirname;
const router = Router();
const deck = [];
router.get("/poke", (req, res) => { });
router.get("/makeDeck", (req, res) => {
    if (currentDir === undefined) {
        res.send("error in currentDir path");
    }
    else {
        const filepath = path.join((currentDir + "../../../public/makeDeckSample.html"));
        console.log("filepath is " + filepath);
        res.sendFile(filepath);
    }
});
export default router;
//# sourceMappingURL=routes.js.map