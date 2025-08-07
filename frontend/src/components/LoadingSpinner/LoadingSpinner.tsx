import styles from './LoadingSpinner.module.css';

const LoadingSpinner = () => {
	return (
		<div className={styles.container}>
			<div className={styles.spinner}></div>
			<div className={styles.text}>Loading...</div>
		</div>
	);
};

export default LoadingSpinner;
