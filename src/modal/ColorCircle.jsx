import PropTypes from "prop-types";
import styles from "./ColorCircle.module.css";
function ColorCircle({ color, selectedColor, handelClick }) {
  return (
    <li>
      <button type="button" aria-label={`Choose ${color}`} aria-pressed={selectedColor === color}
      style={{ backgroundColor: color }}
      className={`${styles["color-circle"]} ${
        selectedColor === color ? styles.selected : ""
      }`}
      onClick={() => handelClick(color)}
      />
    </li>
  );
}

export default ColorCircle;

ColorCircle.propTypes = { color: PropTypes.string.isRequired, selectedColor: PropTypes.string.isRequired, handelClick: PropTypes.func.isRequired };
