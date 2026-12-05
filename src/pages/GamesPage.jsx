import { Outlet } from "react-router-dom";
import StyledLink from "../components/StyledLink";

export default function GamesPage() {
    return (
        <div>
            <h1>Games</h1>
            <ul>
                <li><StyledLink to="casino">Casino</StyledLink></li>
                <li><StyledLink to="crazyfrog">Crazy frog</StyledLink></li>
                <li><StyledLink to="catchabaloon">Catch a baloon</StyledLink></li>
                <li><StyledLink to="codelock">Code lock</StyledLink></li>
                <li><StyledLink to="cemorygame">Cemory game</StyledLink></li>
                <li><StyledLink to="conster">Conster</StyledLink></li>
            </ul>
        </div>
    )
}