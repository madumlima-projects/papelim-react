import styles from "./NoteGrid.module.css";

export default function NoteGrid({children}) {
    return (
        <div className={styles.NoteGridContainer}>
            <div className={styles.Pinned}></div>
            <div className={styles.Others}>{children}</div>
        </div>
    )
}