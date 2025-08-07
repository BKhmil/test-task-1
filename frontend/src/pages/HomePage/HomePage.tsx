import styles from './HomePage.module.css';
import { useAppSelector } from '../../hooks/rtk';

const HomePage = () => {
	const { user } = useAppSelector((state) => state.user);
	const isAuthenticated = !!user;

	return (
		<div className={styles.container}>
			<div className={styles.content}>
				<h1 className={styles.title}>Welcome to TodosMaster</h1>
				{isAuthenticated ? (
					<p className={styles.description}>Enjoy our product!</p>
				) : (
					<p className={styles.description}>
						To make your life easier, register or sign in to your account and
						get access to our functionality
					</p>
				)}
			</div>
		</div>
	);
};

export default HomePage;
