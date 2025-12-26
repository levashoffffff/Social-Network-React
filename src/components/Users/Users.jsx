import styles from './Users.module.css';

const Users = () => {
    return (
        <div id="users" className={styles.page}>
            <h2>Пользователи</h2>
            <ul className={styles["item-list"]}>
                <li className={styles["item-list-item"]}>
                    <img
                        src="https://i.pravatar.cc/50?u=a042581f4e29026704c"
                        alt="Avatar"
                    />
                    <div className={styles["item-list-item-info"]}><h4>Елена</h4></div>
                    <button>Добавить в друзья</button>
                </li>
                <li className={styles["item-list-item"]}>
                    <img
                        src="https://i.pravatar.cc/50?u=a042581f4e29026704d"
                        alt="Avatar"
                    />
                    <div className={styles["item-list-item-info"]}><h4>Иван</h4></div>
                    <button>Добавить в друзья</button>
                </li>
            </ul>
        </div>
    )
}

export default Users;