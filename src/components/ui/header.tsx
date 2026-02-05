import React from "react";
import styles from  '@/components/styles/header.module.css'
import Image from "next/image";
export default function Header() {
    return (
        <div className={styles.container}>
            <div className={styles.logo}>
                <p>Logo</p>
            </div>
            <nav className={styles.nav}>
                <ul className={styles.nav_links}>
                    <li><a href={'dashboard'}>Home</a></li>
                    <li><a href={'dashboard'}>Projects</a></li>
                    <li><a href={'auth/login'}>Login</a></li>
                </ul>
            </nav>
        </div>
    )
}
export { Header }