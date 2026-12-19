import backGroundImage from "../../assets/frontLogo.png"
import styles from './NotesHomePage.module.css'
const NotesHomePage = () => {
    return (
        <div className={styles.container}>
            <img src={backGroundImage} alt="" className={styles.frontLogo} />
            <h1 className={styles.header}>Pocket Notes</h1>
            <p>Create a group to start writing. Notes stay in this browser.</p>
            <div className={styles.bottom}>
                <p className={styles.bottomText}>Clearing site data deletes your notes.</p>
            </div>
        </div>
    )
}

export default NotesHomePage