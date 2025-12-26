import styles from './Messages.module.css';

const Messages = () => {
    return (
        <div id="messages" className={styles.page}>
            <h2>Сообщения</h2>
            <ul className={styles["item-list"]}>
                <li className={styles["item-list-item"]}>
                    <img
                        src="https://i.pravatar.cc/50?u=a042581f4e29026704a"
                        alt="Avatar"
                    />
                    <div className={styles["item-list-item-info"]}>
                        <h4>Андрей</h4>
                        <p>Привет! Как дела?</p>
                    </div>
                </li>
                <li className={styles["item-list-item"]}>
                    <img
                        src="https://i.pravatar.cc/50?u=a042581f4e29026704b"
                        alt="Avatar"
                    />
                    <div className={styles["item-list-item-info"]}>
                        <h4>Мария</h4>
                        <p>Встречаемся завтра в 6.</p>
                    </div>
                </li>
            </ul>
        </div>
    )
}

export default Messages;