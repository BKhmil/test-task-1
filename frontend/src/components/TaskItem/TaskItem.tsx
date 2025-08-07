import { useState, type FC } from 'react';
import { ETaskStatus } from '../../enums/task-status.enum';
import type { ITask } from '../../interfaces/task.interface';
import {
	useDeleteTaskMutation,
	useUpdateTaskMutation,
} from '../../store/api/task.api';
import styles from './TaskItem.module.css';

interface TaskItemProps {
	task: ITask;
	onUpdate?: () => void;
}

const TaskItem: FC<TaskItemProps> = ({ task, onUpdate }) => {
	const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();
	const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation();
	const [isEditMode, setIsEditMode] = useState(false);
	const [editData, setEditData] = useState({
		title: task.title,
		description: task.description,
	});

	const getStatusColor = (status: ETaskStatus) => {
		switch (status) {
			case ETaskStatus.TODO:
				return styles.statusTodo;
			case ETaskStatus.IN_PROGRESS:
				return styles.statusInProgress;
			case ETaskStatus.DONE:
				return styles.statusDone;
			default:
				return '';
		}
	};

	const truncateDescription = (text: string) => {
		return text.length > 50 ? text.slice(0, 50) + '...' : text;
	};

	const handleStatusChange = async (newStatus: ETaskStatus) => {
		await updateTask({
			id: String(task.id),
			data: { status: newStatus },
		}).unwrap();
		onUpdate?.();
	};

	const handleEdit = async () => {
		if (!editData.title.trim()) {
			return;
		}

		if (!editData.description.trim()) {
			return;
		}

		const result = await updateTask({
			id: String(task.id),
			data: {
				...editData,
				status: task.status,
			},
		}).unwrap();
		setIsEditMode(false);
		onUpdate?.();
	};

	const handleDelete = async () => {
		await deleteTask(String(task.id)).unwrap();
		onUpdate?.();
	};

	const handleCancelEdit = () => {
		setEditData({
			title: task.title,
			description: task.description,
		});
		setIsEditMode(false);
	};

	if (isEditMode) {
		return (
			<div className={styles.row}>
				<div className={styles.titleCol}>
					<input
						type='text'
						value={editData.title}
						onChange={(e) =>
							setEditData({ ...editData, title: e.target.value })
						}
						className={styles.editInput}
					/>
				</div>
				<div className={styles.descriptionCol}>
					<textarea
						value={editData.description}
						onChange={(e) =>
							setEditData({ ...editData, description: e.target.value })
						}
						className={styles.editTextarea}
						rows={3}
					/>
				</div>
				<div className={styles.statusCol}>
					<span className={`${styles.status} ${getStatusColor(task.status)}`}>
						{task.status.replace('_', ' ')}
					</span>
				</div>
				<div className={styles.actionsCol}>
					<button
						className={`${styles.actionButton} ${styles.saveButton}`}
						onClick={handleEdit}
						disabled={isUpdating}
					>
						{isUpdating ? 'Saving...' : 'Save'}
					</button>
					<button
						className={`${styles.actionButton} ${styles.cancelButton}`}
						onClick={handleCancelEdit}
						disabled={isUpdating}
					>
						Cancel
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className={styles.row}>
			<div className={styles.titleCol}>{task.title}</div>
			<div className={styles.descriptionCol}>
				{task.description ? truncateDescription(task.description) : '-'}
			</div>
			<div className={styles.statusCol}>
				<span className={`${styles.status} ${getStatusColor(task.status)}`}>
					{task.status.replace('_', ' ')}
				</span>
			</div>
			<div className={styles.actionsCol}>
				<div className={styles.statusButtons}>
					<button
						className={`${styles.statusButton} ${styles.todoButton} ${
							task.status === ETaskStatus.TODO ? styles.activeStatus : ''
						}`}
						onClick={() => handleStatusChange(ETaskStatus.TODO)}
						disabled={isUpdating}
						title='Set to Todo'
					>
						Todo
					</button>
					<button
						className={`${styles.statusButton} ${styles.progressButton} ${
							task.status === ETaskStatus.IN_PROGRESS ? styles.activeStatus : ''
						}`}
						onClick={() => handleStatusChange(ETaskStatus.IN_PROGRESS)}
						disabled={isUpdating}
						title='Set to In Progress'
					>
						Progress
					</button>
					<button
						className={`${styles.statusButton} ${styles.doneButton} ${
							task.status === ETaskStatus.DONE ? styles.activeStatus : ''
						}`}
						onClick={() => handleStatusChange(ETaskStatus.DONE)}
						disabled={isUpdating}
						title='Set to Done'
					>
						Done
					</button>
				</div>
				<div className={styles.actionButtons}>
					<button
						className={`${styles.actionButton} ${styles.editButton}`}
						onClick={() => setIsEditMode(true)}
						disabled={isUpdating || isDeleting}
					>
						Edit
					</button>
					<button
						className={`${styles.actionButton} ${styles.deleteButton}`}
						onClick={handleDelete}
						disabled={isUpdating || isDeleting}
					>
						{isDeleting ? 'Deleting...' : 'Delete'}
					</button>
				</div>
			</div>
		</div>
	);
};

export default TaskItem;
