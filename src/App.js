import {Component} from "react";
import Casino from "./components/Casino";
import CrazyFrog from "./components/CrazyFrog";
import CatchABalloon from "./components/CatchABalloon";
import CodeLock from "./components/CodeLock";
import CemoryGame from "./components/CemoryGame";
import Form from "./components/Form";
import StudentForm from "./components/StudentForm";
import Monster from "./components/monster-game/Monster";

class App extends Component {
  render() {
    return (
      <>
        <Casino/>
        <CrazyFrog/>
        <CatchABalloon/>
        <CodeLock/>
        <CemoryGame/>
        <Form/>
        <StudentForm/>
        <Monster/>
      </>
    );
  }
}

export default App;
