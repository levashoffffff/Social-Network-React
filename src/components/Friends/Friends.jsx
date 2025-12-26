import styles from './Friends.module.css';

const Friends = () => {
    return (
        <div id="friends" className={styles.page}>
            <h2>Друзья</h2>
            <ul className={styles["item-list"]}>
                <li className={styles["item-list-item"]}>
                    <img
                        src="https://i.pravatar.cc/50?u=a042581f4e29026704e"
                        alt="Avatar"
                    />
                    <div className={styles["item-list-item-info"]}><h4>Сергей</h4></div>
                </li>
                <li className={styles["item-list-item"]}>
                    <img
                        src="https://i.pravatar.cc/50?u=a042581f4e29026704f"
                        alt="Avatar"
                    />
                    <div className={styles["item-list-item-info"]}><h4>Ольга</h4></div>
                </li>
            </ul>
        </div>
    )
}

export default Friends;