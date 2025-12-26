import styles from './Sidebar.module.css';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className={styles.sidebar}>
            <nav className={styles["sidebar-nav"]}>
                <ul>
                    <li><NavLink to="/profile" className={styles["nav-link"]}>Профиль</NavLink></li>
                    <li><NavLink to="/friends" className={styles["nav-link"]}>Друзья</NavLink></li>
                    <li><NavLink to="/messages" className={styles["nav-link"]}>Сообщения</NavLink></li>
                    <li><NavLink to="/users" className={styles["nav-link"]}>Пользователи</NavLink></li>
                    <li><NavLink to="/news" className={styles["nav-link"]}>Новости</NavLink></li>
                    <li><NavLink to="/musics" className={styles["nav-link"]}>Музыка</NavLink></li>
                    <li><NavLink to="/settings" className={styles["nav-link"]}>Настройки</NavLink></li>
                </ul>
            </nav>
        </aside>
    )
}

export default Sidebar;