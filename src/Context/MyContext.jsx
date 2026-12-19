import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { NotesContext } from "./NotesContext";
import { GROUPS, readList } from "../storage";

function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    try {
      return readList(GROUPS);
    } catch {
      return null;
    }
  });
  const [drafts, setDrafts] = useState({});
  // Selected options
  const [selected, setSelected] = useState("");
  // For Mobile Display
  const [isMobile, setIsMobile] = useState(false);
  // Complementry function for Mobile display
  const [display, setDisplay] = useState(false);

  useEffect(() => {
    // This function updates the state variable `isMobile` based on the window's inner width
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };
  
    // We add an event listener to the window object for the 'resize' event and call `handleResize` whenever the event occurs.
    window.addEventListener("resize", handleResize);
    
    // Call `handleResize` once when the component mounts to set the initial value of `isMobile`
    handleResize();
  
    // Clean up by removing the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (!notes) {
    return <p role="alert">Cannot read your saved groups. Check browser storage or restore a backup, then reload. Nothing was overwritten.</p>;
  }

  return (
    <NotesContext.Provider
      value={{
        notes,
        setNotes,
        drafts,
        setDrafts,
        selected,
        setSelected,
        isMobile,
        display,
        setDisplay,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}
export default NotesProvider;
NotesProvider.propTypes = { children: PropTypes.node.isRequired };
