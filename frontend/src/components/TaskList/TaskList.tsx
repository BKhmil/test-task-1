import { useEffect, useState, type FC } from 'react';
import { ETaskStatus } from '../../enums/task-status.enum';
import { useGetTasksQuery } from '../../store/api/task.api';
import Pagination from '../Pagination/Pagination';
import TaskItem from '../TaskItem/TaskItem';
import styles from './TaskList.module.css';

interface TaskListProps {
	statusFilter: 'all' | 'todo' | 'in_progress' | 'done';
	onRefetch?: (refetchFn: () => void) => void;
}

const TaskList: FC<TaskListProps> = ({ statusFilter, onRefetch }) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [limit] = useState(10);

	const getStatusForApi = (filter: string) => {
		switch (filter) {
			case 'todo':
				return ETaskStatus.TODO;
			case 'in_progress':
				return ETaskStatus.IN_PROGRESS;
			case 'done':
				return ETaskStatus.DONE;
			default:
				return undefined;
		}
	};

	const queryParams = {
		page: currentPage,
		limit,
		...(getStatusForApi(statusFilter) && {
			status: getStatusForApi(statusFilter),
		}),
	};

	const { data, isLoading, error, refetch } = useGetTasksQuery(queryParams);

	useEffect(() => {
		setCurrentPage(1);
	}, [statusFilter]);

	useEffect(() => {
		refetch();
	}, [currentPage, statusFilter, refetch]);

	useEffect(() => {
		if (onRefetch) {
			onRefetch(refetch);
		}
	}, [onRefetch, refetch]);

	const handlePageChange = (page: number) => {
		setCurrentPage(page);
	};

	const totalPages = data ? Math.ceil(data.total / limit) : 1;

	if (isLoading) {
		return (
			<div className={styles.container}>
				<div className={styles.loading}>Loading tasks...</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className={styles.container}>
				<div className={styles.error}>
					Error loading tasks. Please try again.
				</div>
			</div>
		);
	}

	if (!data || !data.tasks || data.tasks.length === 0) {
		return (
			<div className={styles.container}>
				<div className={styles.empty}>No tasks found.</div>
			</div>
		);
	}

	return (
		<div className={styles.container}>
			<div className={styles.tableHeader}>
				<div className={styles.titleCol}>Title</div>
				<div className={styles.descriptionCol}>Description</div>
				<div className={styles.statusCol}>Status</div>
				<div className={styles.actionsCol}>Actions</div>
			</div>

			<div className={styles.tableBody}>
				{data.tasks.map((task) => (
					<TaskItem key={task.id} task={task} onUpdate={refetch} />
				))}
			</div>

			<Pagination
				currentPage={currentPage}
				totalPages={totalPages}
				onPageChange={handlePageChange}
			/>
		</div>
	);
};

export default TaskList;
