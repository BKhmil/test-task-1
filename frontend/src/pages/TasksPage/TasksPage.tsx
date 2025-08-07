import { useRef, useState } from 'react';
import CreateTaskModal from '../../components/CreateTaskModal/CreateTaskModal';
import TaskList from '../../components/TaskList/TaskList';
import styles from './TasksPage.module.css';

type TaskStatusFilter = 'all' | 'todo' | 'in_progress' | 'done';

const TasksPage = () => {
	const [statusFilter, setStatusFilter] = useState<TaskStatusFilter>('all');
	const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
	const refetchRef = useRef<(() => void) | null>(null);

	const handleCreateSuccess = () => {
		if (refetchRef.current) {
			refetchRef.current();
		}
	};

	const handleRefetch = (refetchFn: () => void) => {
		refetchRef.current = refetchFn;
	};

	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<div className={styles.titleSection}>
					<h1 className={styles.title}>My Tasks</h1>
					<button
						type='button'
						className={styles.createButton}
						onClick={() => setIsCreateModalOpen(true)}
					>
						+ Add Task
					</button>
				</div>

				<div className={styles.filters}>
					<label className={styles.radioLabel}>
						<input
							type='radio'
							name='status'
							value='all'
							checked={statusFilter === 'all'}
							onChange={(e) =>
								setStatusFilter(e.target.value as TaskStatusFilter)
							}
						/>
						<span>All</span>
					</label>

					<label className={styles.radioLabel}>
						<input
							type='radio'
							name='status'
							value='todo'
							checked={statusFilter === 'todo'}
							onChange={(e) =>
								setStatusFilter(e.target.value as TaskStatusFilter)
							}
						/>
						<span>Todo</span>
					</label>

					<label className={styles.radioLabel}>
						<input
							type='radio'
							name='status'
							value='in_progress'
							checked={statusFilter === 'in_progress'}
							onChange={(e) =>
								setStatusFilter(e.target.value as TaskStatusFilter)
							}
						/>
						<span>In Progress</span>
					</label>

					<label className={styles.radioLabel}>
						<input
							type='radio'
							name='status'
							value='done'
							checked={statusFilter === 'done'}
							onChange={(e) =>
								setStatusFilter(e.target.value as TaskStatusFilter)
							}
						/>
						<span>Done</span>
					</label>
				</div>
			</div>

			<TaskList statusFilter={statusFilter} onRefetch={handleRefetch} />

			<CreateTaskModal
				isOpen={isCreateModalOpen}
				onClose={() => setIsCreateModalOpen(false)}
				onSuccess={handleCreateSuccess}
			/>
		</div>
	);
};

export default TasksPage;
