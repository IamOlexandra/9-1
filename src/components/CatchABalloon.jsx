import { Component } from "react";

export default class CatchABalloon extends Component {
    randomPosition = () => {
        return Math.floor(Math.random() * 450);
    }
    moveBall = () => {
        if(!this.state.gameOver) {
            return;
        }
        const randomX = this.randomPosition(),
            randomY = this.randomPosition();
        this.setState(prev => {
            const newScore = prev.score + 1;
            return {
                x: randomX,
                y: randomY,
                score: newScore,
                gameOver: newScore >= 15,
            }
        });
    }
    state = {
        x: this.randomPosition(),
        y: this.randomPosition(),
        score: 0,
        gameOver: false,
    }
    render() {
        return (
            <>
                <div style={{
                    position: "relative",
                    width: "500px",
                    height: "500px",
                    backgroundColor: "#30ffff",
                    overflow: "hidden",
                }}>
                    {!this.state.gameOver && (
                        <div onClick={this.moveBall} style={{
                            position: "absolute",
                            left: this.state.x,
                            top: this.state.y,
                            fontSize: "50px",
                        }}>🎈</div>
                    )}
                </div>
            </>
        );
    }
}