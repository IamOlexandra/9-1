import { Component } from "react";
import "./monster.css"

export default class Monster extends Component {
    state = {
        bestScore: 0,
        score: 0,
        time: 30,
        isPlaying: false,
        position: {
            top: 50,
            left: 50,
        }
    }
    timer;
    componentDidMount() {
        this.setState({bestScore: localStorage.getItem("bestScore")});
    }
    componentDidUpdate(prevProps, prevState) {
        // Add bestScore mechanic
    }
    componentWillUnmount() {
        clearInterval(this.timer);
    }
    startGame = () => {
        clearInterval(this.timer);
        this.setState({isPlaying: true});
        this.timer = setInterval(() => {
            this.setState(prev => ({time: prev.time - 1}));
            if(this.state.time === 0) {
                this.setState({isPlaying: false});
                clearInterval(this.timer);
            }
        }, 1000)
    }
    catchMonster = () => {
        this.setState(prev => ({score: prev.score + 1}));
        this.moveMonster();
    }
    moveMonster = () => {
        this.setState({position: {
            top: Math.floor(Math.random() * 90),
            left: Math.floor(Math.random() * 90),
        }})
    }
    render() {
        const {bestScore, score, time, isPlaying, position} = this.state;
        return (
            <div className="game">
                <button onClick={this.startGame}>Start</button>
                <p>Score: {score}</p>
                <p>Time left: {time}</p>
                <div className="field">
                    {isPlaying && (<button className="monster" onClick={this.catchMonster} style={{
                        top: position.top + "%",
                        left: position.left + "%",
                    }}>👹</button>)}
                </div>
            </div>
        );
    }
}