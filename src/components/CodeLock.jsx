import { Component } from "react";

export default class CodeLock extends Component {
    state = {
        userCode: "",
        realCode: Math.floor(Math.random() * 9000) + 1000,
        message: "",
        locked: true,
        attempts: "",
    }
    addNumber = (number) => {
        if (this.state.userCode.length >= 4 || !this.state.locked) {
            return;
        }
        this.setState(prev => ({userCode: prev.userCode + number}));
    }
    checkCode = () => {
        const secret = this.state.realCode,
            user = Number(this.state.userCode);
        if (secret === user) {
            this.setState({locked: false, message: "Ти переміг!"});
            return;
        }
        this.setState(prev => ({
            attempts: prev.attempts + 1,
            userCode: "",
            message: user < secret ? "Число більше" : "Число менше",
        }))
    }
    render() {
        return (
            <>
                <h2>Підбери код</h2>
                <p>{this.state.message}</p>
                <p>{this.state.userCode}</p>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(item => <button key={item} onClick={() => this.addNumber(item)}>{item}</button>)}
                <button onClick={this.checkCode}>Try</button>
            </>
        );
    }
}