import {Component} from "react";
import styles from "../style.module.css"

const COURSES = {
    HTML: "HTML",
    CSS: "CSS",
    JS: "JavaScript",
    REACT: "React",
}
const INITIAL_STATE = {
    name: "",
    group: "",
    attendance: false,
    course: null,
}

export default class StudentForm extends Component {
    state = {...INITIAL_STATE, students: []}
    handleSubmit = event => {
        event.preventDefault();
        const {name, group, attendance, course} = this.state;
        const student = {name, group, attendance, course};
        this.setState(prev => ({
            students: [...prev.students, student],
        }));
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
        const {name, group, attendance, course, students} = this.state;
        return (
            <div className={styles.container}>
                <form className={styles.form} onSubmit={this.handleSubmit}>
                    <input type="text" name="name" value={name} onChange={this.handleChange}/>
                    <input type="text" name="group" value={group} onChange={this.handleChange}/>
                    <label>
                        Був на уроці
                        <input type="checkbox" name="attendance" value={attendance} checked={attendance} onChange={this.handleChange}/>
                    </label>
                    <label>
                        HTML{" "}
                        <input type="radio" checked={course === COURSES.HTML} value={COURSES.HTML} onChange={this.handleChange} name="course"/>
                    </label>
                    <label>
                        CSS{" "}
                        <input type="radio" checked={course === COURSES.CSS} value={COURSES.CSS} onChange={this.handleChange} name="course"/>
                    </label>
                    <label>
                        JavaScript{" "}
                        <input type="radio" checked={course === COURSES.JS} value={COURSES.JS} onChange={this.handleChange} name="course"/>
                    </label>
                    <label>
                        React{" "}
                        <input type="radio" checked={course === COURSES.REACT} value={COURSES.REACT} onChange={this.handleChange} name="course"/>
                    </label>
                    <button type="submit">Log</button>
                </form>
                <ul className={styles.studens}>
                    {students.map((student, index) => (
                        <li key={index} className={styles.student}>
                            <p>Ім'я: {student.name}</p>
                            <p>Група: {student.group}</p>
                            <p>Курс: {student.course}</p>
                            <p>{student.attendance ? "Були на уроці" : "Не були на уроці"}</p>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
}