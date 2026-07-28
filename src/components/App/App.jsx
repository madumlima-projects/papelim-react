
import styles from './App.module.css'
import NoteCard from "../NoteCard/NoteCard.jsx";
import NoteGrid from "../NoteGrid/NoteGrid.jsx";
import ComposeBox from "../ComposeBox/ComposeBox.jsx";
import {useState} from "react";

function App() {
   const [notes, setNotes] = useState([]);

   const handleCreateNote = (noteInfo) => {
       setNotes(prev => [...prev, {...noteInfo, id: crypto.randomUUID()}]);
   }

  return (

      <div className={styles.AppContainer}>
          <ComposeBox onCreateNote={handleCreateNote}/>
          <NoteGrid notes={notes}>
              {notes.map((note) => (
                  <NoteCard key={note.id} title={note.NoteTitle} description={note.NoteDescription} />
              ))}
          </NoteGrid>
      </div>
  )
}

export default App
