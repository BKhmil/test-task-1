import { useNavigate } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
	const navigate = useNavigate();

	const handleGoHome = () => {
		navigate('/');
	};

	return (
		<div className={styles.container}>
			<div className={styles.content}>
				<div className={styles.errorCode}>404</div>
				<h1 className={styles.title}>Page Not Found</h1>
				<p className={styles.description}>
					Sorry, the page you are looking for doesn't exist or has been moved.
				</p>
				<button
					type='button'
					className={styles.homeButton}
					onClick={handleGoHome}
				>
					Go to Home
				</button>
			</div>
		</div>
	);
};

export default NotFoundPage;
