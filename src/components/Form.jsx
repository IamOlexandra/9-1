import {Component} from "react";

const GENDER = {
    MALE: "male",
    FEMALE: "female",
    COMPLICATED: "it's complicated",
}
const INITIAL_STATE = {
    login: "",
    email: "",
    password: "",
    gender: null,
    age: "",
    agreed: false,
}

export default class Form extends Component {
    state = {...INITIAL_STATE}
    handleSubmit = event => {
        event.preventDefault();
        const {login, email, password, gender, age, agreed} = this.state;
        console.log(login, email, password, gender, age, agreed);
        this.reset();
    }
    handleChange = event => {
        const {name, value, type, checked} = event.target;
        this.setState({
            [name]: type === "checkbox" ? checked : value,
        });
    }
    reset = () => {
        this.setState({...INITIAL_STATE})
    }
    render() {
        const {login, email, password, gender, age, agreed} = this.state;
        return (
            <form onSubmit={this.handleSubmit}>
                <input type="text" name="login" value={login} onChange={this.handleChange}/>
                <input type="email" name="email" value={email} onChange={this.handleChange}/>
                <input type="password" name="password" value={password} onChange={this.handleChange}/>
                <label>
                    male{" "}
                    <input type="radio" checked={gender === GENDER.MALE} value={GENDER.MALE} onChange={this.handleChange} name="gender"/>
                </label>
                <label>
                    female{" "}
                    <input type="radio" checked={gender === GENDER.FEMALE} value={GENDER.FEMALE} onChange={this.handleChange} name="gender"/>
                </label>
                <label>
                    it's complicated{" "}
                    <input type="radio" checked={gender === GENDER.COMPLICATED} value={GENDER.COMPLICATED} onChange={this.handleChange} name="gender"/>
                </label>
                <label>
                    Ви погоджуєтеся продати свою душу
                    <input type="checkbox" name="agreed" value={agreed} checked={agreed} required onChange={this.handleChange}/>
                </label>
                <label>
                    Обери вік:
                    <select name="age" value={age} onChange={this.handleChange}>
                        <option value="0-17">0-17</option>
                        <option value="18-60">18-60</option>
                        <option value="60+">60+</option>
                    </select>
                </label>
                <button type="submit">login</button>
            </form>
        )
    }
}