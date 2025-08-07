import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import type { RootState } from '../../store/store';
import styles from './Navigation.module.css';

const Navigation = () => {
	const user = useSelector((state: RootState) => state.user.user);
	const [isAuthInitComplete, setIsAuthInitComplete] = useState(false);

	useEffect(() => {
		const checkAuthInit = () => {
			const authInitLoading = (window as any).authInitLoading;
			if (authInitLoading === false) {
				setIsAuthInitComplete(true);
			} else {
				setTimeout(checkAuthInit, 100);
			}
		};

		checkAuthInit();
	}, []);

	return (
		<nav className={styles.navigation}>
			<NavLink
				to='/'
				className={({ isActive }) =>
					`${styles.navLink} ${isActive ? styles.active : ''}`
				}
				end
			>
				Home
			</NavLink>
			{isAuthInitComplete && user && (
				<NavLink
					to='/tasks'
					className={({ isActive }) =>
						`${styles.navLink} ${isActive ? styles.active : ''}`
					}
				>
					Tasks
				</NavLink>
			)}
		</nav>
	);
};

export default Navigation;
