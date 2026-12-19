import styles from "./NotesDisplay.module.css"
import NotesHomePage from './NotesHomePage'
import NotesByKey from './NotesByKey'
import useNotes from '../../Hooks/useNotes'
const NotesDisplay = () => {
  const { selected } = useNotes();
  return (
    <div className={styles.container}>
      {selected === "" ? <NotesHomePage/> : <NotesByKey key={selected}/>}
    </div>


  )
}

export default NotesDisplay