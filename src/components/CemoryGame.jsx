import { useEffect, useState } from "react";

const COLORS = ["red", "green", "blue", "yellow"];

export default function CemoryGame() {
    const [sequence, setSequence] = useState([]);
    const [userSequence, setUserSequence] = useState([]);
    const [activeColor, setActiveColor] = useState("");
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState("");
    const [isWaiting, setIsWaiting] =useState(false);
    let timer = null;
    function handleClick (color) {
        if (isWaiting) {return}
        const newUserSequence = [...userSequence, color];
        if (color !== sequence[newUserSequence.length - 1]) {
            setMessage("Неправильний колір!");
            return;
        }
        if (newUserSequence.length === sequence.length) {
            setUserSequence(newUserSequence);
            setScore(prev => prev + 1);
            setMessage("Ти переміг");
            return;
        }
        setUserSequence(newUserSequence);
        setMessage("Хай буде");
    }
    function startGame() {
        const newSequence = [];
        for(let i = 0; i < 4; i++) {
            newSequence.push(COLORS[Math.floor(Math.random() * COLORS.length)]);
        }
        setSequence(newSequence);
        setUserSequence(userSequence);
    }
    // function showColor() {
    //     const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    //     setCorrectColor(randomColor);
    //     setActiveColor(randomColor);
    //     setIsWaiting(true);
    //     setTimeout(() => {
    //         setActiveColor(null);
    //         setIsWaiting(false)
    //     }, 300)
    // }
    useEffect(() => {
        showSequence();
    }, [sequence]);
    function showSequence() {
        setIsWaiting(true);
        sequence.forEach((color, index) => {
            setTimeout(() => setActiveColor(color), 800 * index);
            setTimeout(() => setActiveColor(""), 800 * (index + 1) - 200);
        });
        timer = setTimeout(() => {
            setIsWaiting(false);
            setMessage("Повтори")
        }, sequence.length * 800);
    }
    useEffect(() => {
        return clearTimeout(timer);
    })
    return (
        <>
            {COLORS.map(color => (
                <button key={color} onClick={() => handleClick(color)} style={{
                    width: "100px",
                    height: "100px",
                    backgroundColor: activeColor === color ? "white" : color,
                }}></button>
            ))}
            <p>{message}</p>
            <button onClick={() => {startGame()}}>START</button>
        </>
    );
}

// Допишимо, коли вивчимо щось там