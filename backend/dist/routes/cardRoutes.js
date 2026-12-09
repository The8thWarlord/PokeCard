import { Router } from "express";
import cardData from "../data/pokemon_cards_complete.json" with { type: "json" };
const router = Router();
router.get("/cards/:name", async (req, res) => {
    const cardName = req.params.name;
    console.log(cardName);
    const currCard = cardData.find((currCard) => cardName.toLowerCase() === currCard.name.toLowerCase());
    if (currCard === undefined) {
        res.status(404).json({
            message: "Card not found",
        });
    }
    else {
        const cardId = currCard?.card_name;
        res.status(200).json({
            card_name: cardId,
            message: "This is card id",
            card_url: `http://localhost:3000/cards/${cardId}`,
        });
    }
});
export default router;
//# sourceMappingURL=cardRoutes.js.map