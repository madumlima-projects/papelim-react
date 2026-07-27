
import styles from './App.module.css'
import NoteCard from "../NoteCard/NoteCard.jsx";
import NoteGrid from "../NoteGrid/NoteGrid.jsx";

function App() {

  return (

      <div className={styles.AppContainer}>
          <NoteGrid>
              <NoteCard />
              <NoteCard />
              <NoteCard />
              <NoteCard />
              <NoteCard />
              <NoteCard />
              <NoteCard />
          </NoteGrid>
      </div>
  )
}

export default App
