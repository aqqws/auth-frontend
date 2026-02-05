"use client"

import styles from '@/components/styles/notify.module.css'

import { Toaster as Sonner } from "sonner"
import { toast } from "sonner"
import React from "react";
const Toaster = () => {
  return (
    <Sonner

    />
  )
}
const notify = (state: string, message: string): void => {
    const toastMap = {
        error: () => toast(
            <div className={styles.custom_toast_content}>
                <div className={styles.toast_icon}>!</div>
                <div className={styles.toast_content}>
                    <div className={styles.toast_header}>

                        <div className={styles.toast_title}>Something wrong..</div>
                    </div>
                    <div className={styles.toast_message}>
                        {message}
                    </div>
                </div>

            </div>,
            {
                position: "top-center",
                style: {
                    background: 'radial-gradient(ellipse farthest-corner at top right, #f2695a 3%, #252726 44%, #1f1f1f 74%)',
                    border: 'none',
                    height: '90px',
                    borderRadius: '15px',
                }
            }
        ),
        success: () => toast(
            <div className={styles.custom_toast_content}>
                <div className={`${styles.toast_icon} ${styles.success}`}>✔</div>
                <div className={styles.toast_content}>
                    <div className={styles.toast_header}>

                        <div className={styles.toast_title}>Absolutely!</div>
                    </div>
                    <div className={styles.toast_message}>
                        {message}
                    </div>
                </div>

            </div>,
            {
                position: "top-center",
                style: {
                    background: 'radial-gradient(ellipse farthest-corner at top right, #84dcc5 3%, #252726 44%, #1f1f1f 74%)',
                    border: 'none',
                    height: '90px',
                    borderRadius: '15px',
                }
            }
        ),


        warning: () => toast(
            <div className={styles.custom_toast_content}>
                <div className={`${styles.toast_icon} ${styles.warn}`}>?</div>
                <div className={styles.toast_content}>
                    <div className={styles.toast_header}>

                        <div className={styles.toast_title}>Stop!</div>
                    </div>
                    <div className={styles.toast_message}>
                        {message}
                    </div>
                </div>

            </div>,
            {
                position: "top-center",
                style: {
                    background: 'radial-gradient(ellipse farthest-corner at top right, #f2e55a 3%, #252726 44%, #1f1f1f 74%)',
                    border: 'none',
                    height: '90px',
                    borderRadius: '15px',
                    overflow: 'hidden',
                }

            }
        ),
        danger: () => toast(
            <div className={styles.custom_toast_content}>
                <div className={styles.toast_icon}>!</div>
                <div className={styles.toast_content}>
                    <div className={styles.toast_header}>

                        <div className={styles.toast_title}>WRONG!</div>
                    </div>
                    <div className={styles.toast_message}>
                        {message}
                    </div>
                </div>

            </div>,
            {
                position: "top-center",
                style: {
                    background: 'linear-gradient(15deg, rgba(33, 32, 32, 1) 50%, rgba(55, 40, 40, 1) 71%, rgba(226, 128, 128, 1) 100%)',
                    border: 'none',
                    height: '90px',
                    borderRadius: '15px',
                }
            }
        ),
    };
    (toastMap as Record<string, () => void>)[state]?.();
}
export { Toaster, notify }
