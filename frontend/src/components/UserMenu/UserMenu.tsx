import { useEffect, useRef, useState } from 'react';
import { ELocalStorageKeys } from '../../enums/local-storage-keys.enum';
import { useAppDispatch } from '../../hooks/rtk';
import {
	useLogoutAllMutation,
	useLogoutMutation,
} from '../../store/api/auth.api';
import { userSliceActions } from '../../store/slices/user.slice';
import styles from './UserMenu.module.css';

interface UserMenuProps {
	username: string;
}

const UserMenu = ({ username }: UserMenuProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const menuRef = useRef<HTMLDivElement>(null);
	const [logout] = useLogoutMutation();
	const [logoutAll] = useLogoutAllMutation();
	const dispatch = useAppDispatch();

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleLogout = async () => {
		try {
			await logout().unwrap();
			dispatch(userSliceActions.removeUser());
			localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
			localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);
			localStorage.removeItem('user');
		} catch {
			dispatch(userSliceActions.removeUser());
			localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
			localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);
			localStorage.removeItem('user');
		}
	};

	const handleLogoutAll = async () => {
		try {
			await logoutAll().unwrap();
			dispatch(userSliceActions.removeUser());
			localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
			localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);
			localStorage.removeItem('user');
		} catch {
			dispatch(userSliceActions.removeUser());
			localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
			localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);
			localStorage.removeItem('user');
		}
	};

	return (
		<div className={styles.container} ref={menuRef}>
			<button
				type='button'
				className={styles.trigger}
				onClick={() => setIsOpen(!isOpen)}
			>
				<span className={styles.icon}>👤</span>
			</button>

			{isOpen && (
				<div className={styles.menu}>
					<div className={styles.userInfo}>
						<span className={styles.username}>{username}</span>
					</div>

					<div className={styles.divider}></div>

					<button
						type='button'
						className={styles.menuItem}
						onClick={handleLogout}
					>
						Logout
					</button>

					<button
						type='button'
						className={`${styles.menuItem} ${styles.danger}`}
						onClick={handleLogoutAll}
					>
						Logout All Devices
					</button>
				</div>
			)}
		</div>
	);
};

export default UserMenu;
