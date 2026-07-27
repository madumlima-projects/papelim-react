import styles from "./ComposeBox.module.css"
import { Icon } from "@mdi/react"
import {
    mdiArchiveOutline,
    mdiBellOutline,
    mdiFormatText,
    mdiLabelOutline,
    mdiPaletteOutline,
    mdiPinOutline
} from "@mdi/js";

export default function ComposeBox() {
    return (
        <div className={styles.ComposeBoxContainer}>
            <div className={styles.NoteInfo}>
                <input type="text" className={styles.NoteTitle} placeholder={"Title"}/>
                <textarea className={styles.NoteDescription} placeholder={"Take a note..."}/>
            </div>
            <div className={styles.ActionBar}>
                <div className={styles.Toolbar}>
                    <Icon path={mdiFormatText} className={styles.Icon} title={"Format text"}/>
                    <Icon path={mdiPaletteOutline} className={styles.Icon} title={"Change color"}/>
                    <Icon path={mdiPinOutline} className={styles.Icon} title={"Pin note"} />
                    <Icon path={mdiBellOutline}  className={styles.Icon} title={"Set reminder"}/>
                    <Icon path={mdiArchiveOutline} className={styles.Icon} title={"Archive"}/>
                    <Icon path={mdiLabelOutline} className={styles.Icon} title={"Add label"}/>
                </div>
                <button type={"button"} className={styles.ActionButton}>Close</button>
            </div>
        </div>
    )
}