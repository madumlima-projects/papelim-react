import styles from "./NoteCard.module.css";
import {Icon} from "@mdi/react";
import {mdiPinOutline, mdiPaletteOutline, mdiFormatText, mdiBellOutline, mdiArchiveOutline, mdiLabelOutline, mdiTrashCanOutline} from "@mdi/js";

export default function NoteCard() {
    return (
        <div className={styles.NoteContainer}>
            <div className={styles.NoteInfo}>
                <div className={styles.NoteHeader}>
                    <h2>Title</h2>
                    <Icon path={mdiPinOutline} className={styles.Icon} />
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut dignissim pharetra luctus. Vestibulum ligula quam, aliquam at ipsum ac, porttitor tincidunt dui. In ligula lorem, egestas nec sagittis et, sodales id neque. Ut pulvinar enim sem, id laoreet elit hendrerit in. Praesent venenatis luctus pellentesque. Cras pharetra nunc eget lectus elementum congue. In massa neque, hendrerit ac lacus sit amet, aliquam lacinia felis. Nulla at nisl quis massa porttitor condimentum vel at justo.</p>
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