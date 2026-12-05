import { useEffect, useState } from "react"

export default function CrazyFrog() {
    const [frogIndex, setFrogIndex] = useState(Math.floor(Math.random() * 9));
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState("");
    const [showFrog, setShowFrog] = useState(false);
    function handleClick(index) {
        const isWinner = index === frogIndex;
        setScore(prev => isWinner ? prev + 1 : prev);
        setMessage(isWinner ? "Ти зловив жабу!" : "Промах!");
        setShowFrog(true);
    }
    useEffect(() => {
        setMessage("Знайди жабу!!!!!!");
    }, []);
        
    useEffect(() => {
        const timer = setTimeout(() => {
            const newFrogIndex = Math.floor(Math.random() * 9);
            setFrogIndex(newFrogIndex);
            setMessage("Жаба заховалась");
            setShowFrog(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, [score]);
    const cells = Array.from({length: 9});
    return (
        <>
            <h2>Знайди жабу</h2>
            <h3>Очки: {score}</h3>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 100px)",
                gap: "20px",
            }}>
                {cells.map((_, index) => (
                    <button style={{
                        width: "100px",
                        height: "100px",
                        fontSize: "24px",
                        backgroundImage: "url(https://i.pinimg.com/564x/70/af/dc/70afdc1d423a44be4b34daa09325bd6d.jpg)",
                        backgroundSize: "cover"
                    }} key={index} onClick={() => handleClick(index)}>{showFrog && frogIndex === index ? "🐸" : "?"}</button>
                ))}
            </div>
            <p>{message}</p>
        </>
    );
}