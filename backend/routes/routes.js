import { Router } from "express";
import path, { dirname } from 'path';

const router = new Router();
const deck = [];

router.get('/poke', (req, res)=>{

})

router.get('/makeDeck', (req, res)=>{
    const filepath = (path.join((dirname , '../public/makeDeckSample.html')));

    console.log("filepath is " + filepath);
    res.sendFile(filepath);
})

export default router;