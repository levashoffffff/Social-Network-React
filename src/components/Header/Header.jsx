import style from './Header.module.css';
import { NavLink } from 'react-router-dom';

const Header = () => {
    return (
        <header className={style.header}>
            <div className={style["header-logo"]}>Social</div>
            <div className={style["profile-menu"]}>
                <img src="https://i.pravatar.cc/40?u=a042581f4e29026704d" alt="Profile" className={style["profile-menu-icon"]} id="profile-menu-icon" />
                <div className={style["profile-dropdown"]} id="profile-dropdown">
                    <NavLink to="/profile" className={style["nav-link"]}>Профиль</NavLink>
                    <NavLink to="/settings" className={style["nav-link"]}>Настройки</NavLink>
                    <NavLink to="/" id="logout-button">Выход</NavLink>
                </div>
            </div>
        </header>
    )
}

export default Header;