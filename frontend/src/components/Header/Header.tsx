import { useState, type FC } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import LogoutModal from '../LogoutModal/LogoutModal';
import Navigation from '../Navigation/Navigation';
import UserMenu from '../UserMenu/UserMenu';
import styles from './Header.module.css';

const Header: FC = () => {
	const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
	const user = useSelector((state: RootState) => state.user.user);
	const isAuthenticated = !!user;

	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<h1 className={styles.logo}>TodosMaster</h1>

				<Navigation />

				<div className={styles.authSection}>
					{isAuthenticated && user ? (
						<div className={styles.userSection}>
							<div className={styles.userInfo}>
								<span className={styles.userIcon}>👤</span>
								<span className={styles.username}>{user.username}</span>
							</div>
							<UserMenu username={user.username} />
						</div>
					) : (
						<div className={styles.authButtons}>
							<a href='/auth/sign-in' className={styles.authButton}>
								Sign In
							</a>
							<a href='/auth/sign-up' className={styles.authButton}>
								Sign Up
							</a>
						</div>
					)}
				</div>

				<LogoutModal
					isOpen={isLogoutModalOpen}
					onClose={() => setIsLogoutModalOpen(false)}
				/>
			</div>
		</header>
	);
};

export default Header;
