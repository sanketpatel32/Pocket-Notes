import PropTypes from "prop-types";
import styles from "./MenuSideBar.module.css";
import SideBarOptions from '../../components/SideBarOptions';
import useNotes from '../../Hooks/useNotes';
const MenuSideBar = ({ setModalIsOpen }) => {

  const { notes, setSelected, isMobile, setDisplay } = useNotes();
  function selectGroup(id) {
    setSelected(id);
    if (isMobile) setDisplay(true);
  }
  function handelClick() {
    setModalIsOpen(true);
  }


  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <h1 className={styles.header}>Pocket Notes</h1></div>
      <div className={styles.idList}>
        {notes.map(item => (
          <button key={item.id} className={styles.group} onClick={() => selectGroup(item.id)}>
            <SideBarOptions item={item} />
          </button>
        ))}
      </div>
      <button aria-label="Create group" className={styles.additionSymbol} onClick={handelClick}>+</button>


    </div>
  );
}

export default MenuSideBar;

MenuSideBar.propTypes = { setModalIsOpen: PropTypes.func.isRequired };
