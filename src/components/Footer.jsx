import logo from "../images/logo.png";
import StyledNavLink from "./StyledNavLink";
import styles from "../style.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <StyledNavLink to="/"><img src={logo}/></StyledNavLink>
            </div>
        </footer>
    );
}