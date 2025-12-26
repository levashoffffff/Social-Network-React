import styles from './Profile.module.css';

const Profile = () => {
    return (
        <div id="profile" className={styles.page}>
            <h2>Профиль</h2>
            <div className={styles["profile-header"]}>
                <img
                    src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                    alt="Avatar"
                    className={styles["profile-avatar"]}
                />
                <div className={styles["profile-info"]}>
                    <h1>Артур Пирожков</h1>
                    <p>Онлайн</p>
                    <p>г. Москва</p>
                </div>
            </div>
            <div>
                <h3>О себе:</h3>
                <p>Просто хороший человек.</p>
            </div>
        </div>
    )
}

export default Profile;