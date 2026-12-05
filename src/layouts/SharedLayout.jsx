import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../style.module.css";

export default function SharedLayout() {
    return (
        <div>
            <Header/>
            <main>
                <div className={styles.container}><Outlet/></div>
            </main>
            <Footer/>
        </div>
    );
}