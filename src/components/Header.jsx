import logo from "../images/logo.png";
import StyledNavLink from "./StyledNavLink";
import styles from "../style.module.css";

export default function Header() {
    console.log(styles);
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <StyledNavLink to="/"><img src={logo}/></StyledNavLink>
                <nav className={styles.navigation}>
                    <StyledNavLink to="/">Home</StyledNavLink>
                    <StyledNavLink to="/games">Games</StyledNavLink>
                </nav>
            </div>
        </header>
    );
}