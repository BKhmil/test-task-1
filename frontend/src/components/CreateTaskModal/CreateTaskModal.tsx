import { useForm, type SubmitHandler } from 'react-hook-form';
import { ETaskStatus } from '../../enums/task-status.enum';
import { useCreateTaskMutation } from '../../store/api/task.api';
import styles from './CreateTaskModal.module.css';

interface CreateTaskModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSuccess?: () => void;
}

interface CreateTaskFormData {
	title: string;
	description: string;
}

const CreateTaskModal = ({
	isOpen,
	onClose,
	onSuccess,
}: CreateTaskModalProps) => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<CreateTaskFormData>({
		mode: 'onBlur',
	});

	const [createTask, { isLoading }] = useCreateTaskMutation();

	const onSubmit: SubmitHandler<CreateTaskFormData> = async (data) => {
		await createTask({
			...data,
			status: ETaskStatus.TODO,
		}).unwrap();
		onClose();
		reset();
		onSuccess?.();
	};

	const handleClose = () => {
		reset();
		onClose();
	};

	if (!isOpen) return null;

	return (
		<div className={styles.overlay} onClick={handleClose}>
			<div className={styles.modal} onClick={(e) => e.stopPropagation()}>
				<div className={styles.header}>
					<h2 className={styles.title}>Create New Task</h2>
					<button
						type='button'
						className={styles.closeButton}
						onClick={handleClose}
					>
						×
					</button>
				</div>

				<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
					<div className={styles.inputGroup}>
						<label htmlFor='title' className={styles.label}>
							Title
						</label>
						<input
							type='text'
							id='title'
							{...register('title', {
								required: 'Title is required',
								minLength: {
									value: 3,
									message: 'Title must be at least 3 characters',
								},
								maxLength: {
									value: 100,
									message: 'Title must be less than 100 characters',
								},
							})}
							className={`${styles.input} ${errors.title ? styles.error : ''}`}
						/>
						{errors.title && (
							<span className={styles.errorMessage}>
								{errors.title.message}
							</span>
						)}
					</div>

					<div className={styles.inputGroup}>
						<label htmlFor='description' className={styles.label}>
							Description
						</label>
						<textarea
							id='description'
							{...register('description', {
								required: 'Description is required',
								minLength: {
									value: 10,
									message: 'Description must be at least 10 characters',
								},
								maxLength: {
									value: 500,
									message: 'Description must be less than 500 characters',
								},
							})}
							className={`${styles.textarea} ${
								errors.description ? styles.error : ''
							}`}
							rows={4}
						/>
						{errors.description && (
							<span className={styles.errorMessage}>
								{errors.description.message}
							</span>
						)}
					</div>

					<div className={styles.buttonGroup}>
						<button
							type='button'
							className={styles.cancelButton}
							onClick={handleClose}
							disabled={isLoading || isSubmitting}
						>
							Cancel
						</button>
						<button
							type='submit'
							className={styles.submitButton}
							disabled={isLoading || isSubmitting}
						>
							{isLoading || isSubmitting ? 'Creating...' : 'Create Task'}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default CreateTaskModal;
