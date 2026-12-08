import axios from "axios"
import { useEffect, useState } from "react";

type Card = {
    "card_name" : string,
    "message" : string,
    "card_url" : string
}

async function getCard(cardName : string){
    const response = await axios.get<Card>(`http://localhost:3000/api/cards/${cardName}`);
    const card = response.data;

    const imgUrl = card.card_url;

    return imgUrl;
}

function Card(){

    const [imgUrl, setImgUrl] = useState<string>("");

    useEffect(() => {
        async function fetchCard(){
            try{
                const card = await getCard("Tangela");
                 console.log(card);
                setImgUrl(card)
            }catch(error){
                console.error("Error in fetching card", error);
            }
        }

        fetchCard();
    }, []);

    return <div className="h-20 w-10 border-amber-200">
        {imgUrl && (
            <img src = {imgUrl} alt = "tagnel" />
        )}
    </div>
}

export default Card;