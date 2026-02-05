'use client';
import styles from '@/components/styles/undef.module.css'
import { Header } from '@/components/ui/header'
const ErrorPage = () => {
    return (
        <section className={styles.page}>
            <Header></Header>
            <div className={styles.container}>
                <div className={styles.info_block}>
                    <div className={`${styles.error} text-[128px]`}>500</div>
                    <p className={`${styles.notfound} text-[30px]`}>Something wrong.</p>
                    <p className={styles.link_info}>Try again by clicking on the button below.</p>
                </div>

                <a className={styles.homeButton} href={'dashboard'}><p className={styles.buttonText}></p>Retry</a>
            </div>

        </section>
    )
}
export default ErrorPage;