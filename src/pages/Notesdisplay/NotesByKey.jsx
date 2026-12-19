import styles from './NotesByKey.module.css'
import SideBarOptions from '../../components/SideBarOptions';
import Content from '../../components/Content';
import Notes from './Notes';
import useNotes from '../../Hooks/useNotes';
import { readList } from "../../storage";
import { useState } from 'react';
import backBtn from '../../assets/backBtn.svg'
const NotesByKey = () => {
  const { selected, notes, isMobile, setDisplay } = useNotes();
  const group = notes.find(note => note.id === selected);
  const [notesData, setNotesData] = useState(() => {
    try {
      return readList(selected);
    } catch {
      return null;
    }
  });

  const handelClick = () => {
    if (isMobile) {
      setDisplay(false);
    }
  };


  return (
    <div className={styles.container}>
      <div className={styles.header}
        style={{ backgroundColor: `${group.color}`, color: 'white' }}>
        {isMobile && (
          <button  className={styles.btn} onClick={() => handelClick()}>
            <img src={backBtn} alt="Back to groups" />
          </button>
        )}
        <SideBarOptions item={group} />
      </div>


      <div className={styles.content}>
        {!notesData ? (
          <p role="alert">Cannot read this group. Check browser storage or restore a backup before adding notes.</p>
        ) : notesData.length > 0 ? (
          notesData.map((note, idx) => <Content note={note} key={idx} />)
        ) : (
          <p className={styles.placeholder}>Write the first note in this group.</p>
        )}
      </div>
      <div className={styles.Notes}>
        {notesData && <Notes setNotesData={setNotesData} />}
      </div>


    </div>
  )
}

export default NotesByKey