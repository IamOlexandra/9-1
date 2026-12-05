import Casino from "./components/Casino";
import CrazyFrog from "./components/CrazyFrog";
import CatchABalloon from "./components/CatchABalloon";
import CodeLock from "./components/CodeLock";
import CemoryGame from "./components/CemoryGame";
import Conster from "./components/monster-game/Conster";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import GamesPage from "./pages/GamesPage";
import ErrorPage from "./pages/ErrorPage";
import SharedLayout from "./layouts/SharedLayout";
import GamesLayout from "./layouts/GamesLayout";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<SharedLayout/>}>
          <Route index element={<HomePage/>}/>
          <Route path="games" element={<GamesLayout/>}>
            <Route index element={<GamesPage/>}/>
            <Route path="casino" element={<Casino/>}/>
            <Route path="crazyfrog" element={<CrazyFrog/>}/>
            <Route path="catchabaloon" element={<CatchABalloon/>}/>
            <Route path="codelock" element={<CodeLock/>}/>
            <Route path="cemorygame" element={<CemoryGame/>}/> 
            <Route path="conster" element={<Conster/>}/>
          </Route>
          <Route path="*" element={<ErrorPage/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
