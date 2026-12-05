import { useState } from "react";

const EMOJIS = ["🐼", "🕳️", "💃", "🧸", "🚩", "😨"];

export default function Casino() {
    const [slots, setSlots] = useState(["?", "?", "?"]),
        [message, setMessage] = useState(""),
        [balance, setBalance] = useState(100);
    function roll() {
        if (balance < 10) {
            return;
        }
        const randomSlots = Array.from({length: 3}, () => {
            const randomIndex = Math.floor(Math.random() * EMOJIS.length);
            return EMOJIS[randomIndex];
        });
        const isWinner = randomSlots[0] === randomSlots[1] && randomSlots[1] === randomSlots[2];
        let prize = 0;
        if (isWinner) {
            if (randomSlots[0] === "🐼") {
                prize = 700;
            } else if (randomSlots[0] === "💃") {
                prize = 500;
            } else {
                prize = 200;
            }
        }
        setSlots(randomSlots);
        setMessage(isWinner ? "JACKPOT" :  "Better luck next time, buddy");
        setBalance(prev => prev - 10 + prize);
    }
    function topUpBalance() {
        setBalance(prev => prev + 100);
    }
    return(
        <>
            <h2>CASINO</h2>
            <p>{balance}</p>
            {slots.join(" ")}
            <button onClick={roll} disabled={balance < 10}>Roll!</button>
            <p>{message}</p>
            <p>{balance < 10 ? "Please get more money" : ""}</p>
            <button onClick={topUpBalance}>Top up balance</button>
        </>
    );
}