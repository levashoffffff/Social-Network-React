import styles from './Musics.module.css';

const Musics = () => {
    return (
        <div id="music" className={styles.page}>
            <h2>Музыка</h2>
            <ul className={styles["item-list"]}>
                <li className={styles["item-list-item"]}>
                    <div className={styles["item-list-item-info"]}>
                        <h4>Название трека 1</h4>
                        <p>Исполнитель 1</p>
                    </div>
                    <button>▶</button>
                </li>
                <li className={styles["item-list-item"]}>
                    <div className={styles["item-list-item-info"]}>
                        <h4>Название трека 2</h4>
                        <p>Исполнитель 2</p>
                    </div>
                    <button>▶</button>
                </li>
            </ul>
        </div>
    )
}

export default Musics;