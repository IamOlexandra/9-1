import { useState, useEffect } from "react";

export default function CatchABalloon() {
    const [x, setX] = useState(100),
        [y, setY] = useState(100),
        [score, setScore] = useState(0),
        [gameOver, setGameOver] = useState(true),
        [bestScore, setBestScore] = useState(0),
        [time, setTime] = useState(30),
        [lives, setLives] = useState(3);
    let speed = 2000;
    if (score >= 20) {
        speed = 500;
    } else if (score >= 20) {
        score = 1250;
    }

    //useEffect(() => )

    useEffect(() => {
        if (gameOver) {
            return
        }
        const interval = setInterval(() => {
            setTime(prev => prev - 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [gameOver]);

    useEffect(() => {
        if (time === 0) {
            setGameOver(true);
        }
    }, [time]);

    function randomPosition() {
        return Math.floor(Math.random() * 450);
    }
    function moveBall() {
        const randomX = randomPosition(),
            randomY = randomPosition();
        setX(randomX);
        setY(randomY);
    }
    function catchBalloon() {
        if (gameOver) {
            return;
        }
        setScore(score + 1);
        if(score < bestScore) {
            setBestScore(score);
        }
        moveBall();
    }
    function missedBalloon() {
        if(gameOver) {
            return;
        }
        setLives(prev => prev - 1);
        if (lives === 0) {
            setGameOver(true);
        }
    }

    return (
        <div>
            <p>Очки: </p>
            <p>Рекорд: </p>
            <p>Час: {time}</p>
            <p>Очки: </p>
            <div style={{
                position: "relative",
                width: "500px",
                height: "500px",
                backgroundColor: "#30ffff",
                overflow: "hidden",
            }}>
                {!gameOver && (
                    <button onClick={() => moveBall()} style={{
                        position: "absolute",
                        left: x,
                        top: y,
                        fontSize: "50px",
                        backgroundColor: "transparent",
                        border: "none",
                        cursor: "pointer",
                    }}>🎈</button>
                )}
            </div>
            {gameOver && (
                <div>
                    <button onClick={() => {setGameOver(false)}}>Start game</button>
                    <h2>Гру завершено</h2>
                    <p>Ваш результат: {score}</p>
                </div>
            )}
        </div>
    );
}