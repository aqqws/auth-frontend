'use client';
import styles from '@/components/styles/undef.module.css'
import { Header } from '@/components/ui/header'
const UndefinedPage = () => {
    return (
        <section className={styles.page}>
            <Header></Header>
            <div className={styles.container}>
                <div className={styles.info_block}>
                    <div className={`${styles.error} text-[128px]`}>404</div>
                    <p className={`${styles.notfound} text-[30px]`}>Page Not Found</p>
                    <p className={styles.link_info}>The link you clicked may be broken or the page been removed or replaced</p>
                </div>
                <a className={styles.homeButton} href={'http://localhost:3001/dashboard'}><p className={styles.buttonText}></p>Go Home</a>
            </div>

        </section>
    )
}
export default UndefinedPage;