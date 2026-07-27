import styles from "./NoteCard.module.css";
import {Icon} from "@mdi/react";
import {mdiPinOutline, mdiPaletteOutline, mdiFormatText, mdiBellOutline, mdiArchiveOutline, mdiLabelOutline, mdiTrashCanOutline} from "@mdi/js";

export default function NoteCard({title, description, id}) {
    return (
        <div className={styles.NoteContainer} id={id}>
            <div className={styles.NoteInfo}>
                <div className={styles.NoteHeader}>
                    <h2>{title}</h2>
                    <Icon path={mdiPinOutline} className={styles.Icon} />
                </div>
                <p>{description}</p>
            </div>
            <div className={styles.ActionBar}>
                <Icon path={mdiFormatText} className={styles.Icon} title={"Format text"}/>
                <Icon path={mdiPaletteOutline} className={styles.Icon} title={"Change color"}/>
                <Icon path={mdiBellOutline}  className={styles.Icon} title={"Set reminder"}/>
                <Icon path={mdiArchiveOutline} className={styles.Icon} title={"Archive"}/>
                <Icon path={mdiLabelOutline} className={styles.Icon} title={"Add label"}/>
                <Icon path={mdiTrashCanOutline} className={styles.Icon} title={"Delete note"}/>
            </div>
        </div>
    )
}