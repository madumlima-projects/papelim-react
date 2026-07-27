
import styles from './App.module.css'
import NoteCard from "../NoteCard/NoteCard.jsx";
import NoteGrid from "../NoteGrid/NoteGrid.jsx";
import ComposeBox from "../ComposeBox/ComposeBox.jsx";

function App() {

  return (

      <div className={styles.AppContainer}>
          <ComposeBox />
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
