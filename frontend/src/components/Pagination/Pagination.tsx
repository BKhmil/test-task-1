import { type FC } from 'react';
import styles from './Pagination.module.css';

interface PaginationProps {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
}

const Pagination: FC<PaginationProps> = ({
	currentPage,
	totalPages,
	onPageChange,
}) => {
	if (totalPages <= 1) {
		return null;
	}

	const getVisiblePages = () => {
		const delta = 2;
		const range = [];
		const rangeWithDots = [];

		for (
			let i = Math.max(2, currentPage - delta);
			i <= Math.min(totalPages - 1, currentPage + delta);
			i++
		) {
			range.push(i);
		}

		if (currentPage - delta > 2) {
			rangeWithDots.push(1, '...');
		} else {
			rangeWithDots.push(1);
		}

		rangeWithDots.push(...range);

		if (currentPage + delta < totalPages - 1) {
			rangeWithDots.push('...', totalPages);
		} else if (totalPages > 1) {
			rangeWithDots.push(totalPages);
		}

		return rangeWithDots;
	};

	const visiblePages = getVisiblePages();

	return (
		<div className={styles.container}>
			<button
				className={`${styles.button} ${styles.prevButton}`}
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}
			>
				← Previous
			</button>

			<div className={styles.pages}>
				{visiblePages.map((page, index) => (
					<button
						key={index}
						className={`${styles.button} ${styles.pageButton} ${
							page === currentPage ? styles.active : ''
						}`}
						onClick={() => typeof page === 'number' && onPageChange(page)}
						disabled={typeof page !== 'number'}
					>
						{page}
					</button>
				))}
			</div>

			<button
				className={`${styles.button} ${styles.nextButton}`}
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}
			>
				Next →
			</button>
		</div>
	);
};

export default Pagination;
