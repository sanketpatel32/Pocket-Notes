import PropTypes from "prop-types";
import styles from './SideBarOptions.module.css'
const SideBarOptions = ({ item }) => (
  <span className={styles.container}>
    <span style={{ backgroundColor: item.color }} className={styles.circle}>{item.initials}</span>
    <span className={styles.groupName}>{item.name}</span>
  </span>
);

export default SideBarOptions;

SideBarOptions.propTypes = { item: PropTypes.shape({ name: PropTypes.string, initials: PropTypes.string, color: PropTypes.string }).isRequired };
