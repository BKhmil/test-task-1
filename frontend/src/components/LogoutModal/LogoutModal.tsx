import { ELocalStorageKeys } from '../../enums/local-storage-keys.enum';
import { useAppDispatch } from '../../hooks/rtk';
import {
	useLogoutAllMutation,
	useLogoutMutation,
} from '../../store/api/auth.api';
import { userSliceActions } from '../../store/slices/user.slice';
import styles from './LogoutModal.module.css';

interface LogoutModalProps {
	isOpen: boolean;
	onClose: () => void;
}

const LogoutModal = ({ isOpen, onClose }: LogoutModalProps) => {
	const [logout] = useLogoutMutation();
	const [logoutAll] = useLogoutAllMutation();
	const dispatch = useAppDispatch();

	const clearUserData = () => {
		localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
		localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);
		localStorage.removeItem('user');
		dispatch(userSliceActions.removeUser());
	};

	const handleLogout = async () => {
		try {
			await logout().unwrap();
			clearUserData();
			onClose();
		} catch {
			clearUserData();
			onClose();
		}
	};

	const handleLogoutAll = async () => {
		try {
			await logoutAll().unwrap();
			clearUserData();
			onClose();
		} catch {
			clearUserData();
			onClose();
		}
	};

	if (!isOpen) return null;

	return (
		<div className={styles.overlay} onClick={onClose}>
			<div className={styles.modal} onClick={(e) => e.stopPropagation()}>
				<div className={styles.header}>
					<h2 className={styles.title}>Logout</h2>
					<button
						type='button'
						className={styles.closeButton}
						onClick={onClose}
					>
						×
					</button>
				</div>

				<div className={styles.content}>
					<p className={styles.description}>
						Choose how you want to logout from your account:
					</p>

					<div className={styles.buttonGroup}>
						<button
							type='button'
							className={styles.logoutButton}
							onClick={handleLogout}
						>
							Logout
						</button>

						<button
							type='button'
							className={styles.logoutAllButton}
							onClick={handleLogoutAll}
						>
							Logout All Devices
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LogoutModal;
