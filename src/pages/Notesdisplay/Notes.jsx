import PropTypes from "prop-types";
import { useState } from "react";
import { appendItem } from "../../storage";
import styles from './Notes.module.css'
import useNotes from '../../Hooks/useNotes';
import send from '../../assets/sendIcon.png'
const Notes = ({ setNotesData }) => {
    const { selected, drafts, setDrafts } = useNotes();
    const [error, setError] = useState("");
    const notesText = drafts[selected] ?? "";
    const setNotesText = text => setDrafts(old => ({ ...old, [selected]: text }));

    const saveNote = () => {
      if (!notesText.trim()) return;
      const data = {
        text: notesText,
        date: new Date().toLocaleDateString("en-GB", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      try {
        setNotesData(appendItem(selected, data));
        setNotesText("");
        setError("");
      } catch {
        setError("Could not save. Copy your draft before closing and check browser storage.");
      }
    };

    const handleEnter = event => {
      if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
        event.preventDefault();
        saveNote();
      }
    };

    return (
      <div className={styles.input}>
        {error && <p role="alert">{error}</p>}
        <div className={styles.form}>
          <textarea
            aria-label="New note"
            className={styles.textarea}
            placeholder="Enter your note here..."
            autoFocus
            value={notesText}
            onChange={event => setNotesText(event.target.value)}
            onKeyDown={handleEnter}
          />
          <button className={styles.btn} aria-label="Save note" disabled={!notesText.trim()} onClick={saveNote}>
            <img src={send} alt="" />
          </button>
        </div>
      </div>
    );
};

export default Notes;

Notes.propTypes = { setNotesData: PropTypes.func.isRequired };
