import { Outlet } from 'react-router-dom';
import AuthInit from '../../components/AuthInit/AuthInit';
import Header from '../../components/Header/Header';
import styles from './MainLayout.module.css';
import Footer from "../../components/Footer/Footer";

const MainLayout = () => {
	return (
		<div className={styles.layout}>
			<AuthInit />
			<Header />
			<main className={styles.main}>
				<Outlet />
			</main>
			<Footer />
		</div>
	);
};

export default MainLayout;
