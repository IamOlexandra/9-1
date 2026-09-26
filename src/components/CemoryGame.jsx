import { Component } from "react";

const COLORS = ["red", "green", "blue", "yellow"];

export default class CemoryGame extends Component {
    state = {
        sequence: [],
        userSequence: [],
        activeColor: "",
        score: 0,
        message: "",
        isWaiting: false,
    }
    timer = null;
    handleClick = color => {
        if (this.state.isWaiting) {return}
        const userSequence = [...this.state.userSequence, color];
        if (color !== this.state.sequence[userSequence.length - 1]) {
            this.setState({message: "Неправильний колір!"});
            return;
        }
        if (userSequence.length === this.state.sequence.length) {
            this.setState(prev => ({
                userSequence,
                score: prev.score + 1, 
                message: "Ти переміг",
            }));
            return;
        }
        this.setState({userSequence, message: "Хай буде"});
    }
    startGame = () => {
        const sequence = [];
        for(let i = 0; i < 4; i++) {
            sequence.push(COLORS[Math.floor(Math.random() * COLORS.length)]);
        }
        this.setState({
            sequence,
            userSequence: "",
        });
    }
    showColor = () => {
        const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.setState({
            correctColor: randomColor,
            activeColor: randomColor,
            isWaiting: true,
        });
        setTimeout(() => {
            this.setState({
                activeColor: null,
                isWaiting: false,
            })
        }, 300)
    }
    componentDidUpdate(prevProps, prevState) {
        if (prevState.sequence !== this.state.sequence) {
            console.log(this.state.sequence);
            this.showSequence();
        }
    }
    showSequence = () => {
        const {sequence} = this.state;
        this.setState({isWaiting: true})
        sequence.forEach((color, index) => {
            setTimeout(() => this.setState({activeColor: color}), 800 * index);
            setTimeout(() => this.setState({activeColor: ""}), 800 * (index + 1) - 200);
        });
        this.timer = setTimeout(() => this.setState({isWaiting: false, message: "Повтори"}), sequence.length * 800);
    }
    componentWillUnmount() {
        clearTimeout(this.timer);
    }
    render() {
        return (
            <>
                {COLORS.map(color => (
                    <button key={color} onClick={() => this.handleClick(color)} style={{
                        width: "100px",
                        height: "100px",
                        backgroundColor: this.state.activeColor === color ? "white" : color,
                    }}></button>
                ))}
                <p>{this.state.message}</p>
                <button onClick={() => {this.startGame()}}>START</button>
            </>
        );
    }
}

// Допишимо, коли вивчимо щось там