import { Component } from "react";

export default class CrazyFrog extends Component {
    state = {
        frogIndex: Math.floor(Math.random() * 9),
        score: 0,
        message: "",
        showFrog: false,
    }
    handleClick = (index) => {
        const isWinner = index === this.state.frogIndex;
        this.setState(prev => ({
            score: isWinner ? prev.score + 1 : prev.score,
            message: isWinner ? "Ти зловив жабу!" : "Промах!",
            showFrog: true,
        }))
    }
    componentDidMount() {
        this.setState({message: "Знайди жабу!!!!!!"});
    }
    componentDidUpdate(prevProps, prevState) {
        if(prevState.score !== this.state.score) {
            console.log("Рахунок змінився");
            setTimeout(() => {
                const newFrogIndex = Math.floor(Math.random() * 9);
                this.setState({
                    frogIndex: newFrogIndex,
                    message: "Жаба заховалась",
                    showFrog: false,
                })}, 1000
            );
        }
    }
    render() {
        const cells = Array.from({length: 9});
        return (
            <>
                <h2>Знайди жабу</h2>
                <h3>Очки: {this.state.score}</h3>
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 100px)",
                    gap: "20px",
                }}>
                    {cells.map((_, index) => (
                        <button style={{
                            height: "100px",
                            fontSize: "24px",
                        }} key={index} onClick={() => this.handleClick(index)}>{this.state.showFrog && this.state.frogIndex === index ? "🐸" : "?"}</button>
                    ))}
                </div>
                <p>{this.state.message}</p>
            </>
        );
    }
}
// Показати жабу на кілька секунд (ComponentDidmount); гра триває 30 секунд