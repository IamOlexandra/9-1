import { Component } from "react";
const EMOJIS = ["🐼", "🕳️", "💃", "🧸", "🚩", "😨"];

export default class Casino extends Component {
    state = {
        slots: ["?", "?", "?"],
        message: "",
        balance: 100,
    }
    roll = () => {
        if (this.state.balance < 10) {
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
        this.setState(prevState => ({
            slots: randomSlots,
            message: isWinner ? "JACKPOT" :  "Better luck next time, buddy",
            balance: prevState.balance - 10 + prize,
        }));
    }
    topUpBalance = () => {
        this.setState(prevState => ({balance: prevState.balance + 100}));
    }
    render() {
        const {slots, message, balance} = this.state;
        return(
            <>
                <h2>CASINO</h2>
                <p>{balance}</p>
                {slots.join(" ")}
                <button onClick={this.roll} disabled={balance < 10}>Roll!</button>
                <p>{message}</p>
                <p>{balance < 10 ? "Please get more money" : ""}</p>
                <button onClick={this.topUpBalance}>Top up balance</button>
            </>
        );
    }
}