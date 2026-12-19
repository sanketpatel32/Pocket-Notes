import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { GROUPS, appendItem } from "../storage";
import { v4 } from "uuid";
import styles from "./CreateNoteModal.module.css";
import useNotes from "../Hooks/useNotes";
import ColorCircle from "./ColorCircle";

const colorList = [
  "#B38BFA",
  "#FF79F2",
  "#43E6FC",
  "#F19576",
  "#0047FF",
  "#6691FF",
];
function CreateNoteModal({ setModalIsOpen }) {
  const [selectedColor, setSelectedColor] = useState("#0047FF");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const { setNotes } = useNotes();
  const handelChange = (e) => {
    setName(e.target.value);
  };
  const handelClick = (color) => {
    setSelectedColor(color);
  };
  const handelCreateGroup = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Enter a group name.");
      return;
    }
    const initials = name.trim().toUpperCase().slice(0, 2);
    const newName = name.trim()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    const newNote = {
      name: newName,
      color: selectedColor,
      initials,
      id: v4(),
    };
    try {
      setNotes(appendItem(GROUPS, newNote));
    } catch {
      setError("Could not save the group. Check browser storage and try again.");
      return;
    }
    setName("");
    setSelectedColor("#0047FF");
    setModalIsOpen(false);
  };

  const wrapperRef = useRef(null);
  useEffect(() => {
    const dialog = wrapperRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
      <dialog className={styles.modal} ref={wrapperRef} aria-labelledby="group-title"
        onCancel={() => setModalIsOpen(false)}
        onClick={event => {
          if (event.target !== wrapperRef.current) return;
          const rect = event.target.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) setModalIsOpen(false);
        }}>
        <p className={styles.heading} id="group-title">Create New Notes Group</p>
        <form onSubmit={handelCreateGroup}>
          <div className={styles.groupname}>
            <label htmlFor="groupname">Group name</label>
            <input
              type="text"
              placeholder="Enter a group name"
              id="groupname"
              value={name}
              onChange={(e) => handelChange(e)}
              required
            />
          </div>
          <div className={styles.color}>
            <span>Choose colour</span>
            <ul>
              {colorList.map((color) => (
                <ColorCircle
                  color={color}
                  selectedColor={selectedColor}
                  handelClick={handelClick}
                  key={color}
                />
              ))}
            </ul>
          </div>
          {error && <p role="alert">{error}</p>}
          <div className={styles.actions}>
            <button type="button" className={styles.btn} onClick={() => setModalIsOpen(false)}>Cancel</button>
            <button className={styles.btn}>Create</button>
          </div>
        </form>
      </dialog>
  );
}

export default CreateNoteModal;

CreateNoteModal.propTypes = { setModalIsOpen: PropTypes.func.isRequired };
