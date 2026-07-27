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
import {useState} from "react";

export default function ComposeBox({ onCreateNote }) {

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    //const [isOpen, setIsOpen] = useState(false)


    const handleTitleChange = (event) => {
        setTitle(event.target.value)
    }

    const handleDescriptionChange = (event) => {
        setDescription(event.target.value)
    }

    const handleClose = () => {
        const noteInfo = {
            NoteTitle : title,
            NoteDescription : description
        }
        onCreateNote(noteInfo)
        setTitle("")
        setDescription("")
    }

    return (
        <div className={styles.ComposeBoxContainer}>
            <div className={styles.NoteInfo}>
                <input type="text" className={styles.NoteTitle} placeholder={"Title"} value={title} onChange={handleTitleChange} />
                <textarea className={styles.NoteDescription} placeholder={"Take a note..."} value={description} onChange={handleDescriptionChange} />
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
                <button type={"button"} className={styles.ActionButton} onClick={handleClose}>Close</button>
            </div>
        </div>
    )
}