import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { ELocalStorageKeys } from '../../enums/local-storage-keys.enum';
import { useAppDispatch } from '../../hooks/rtk';
import type { ISignInRequest } from '../../interfaces/auth.interface';
import { useSignInMutation } from '../../store/api/auth.api';
import { userSliceActions } from '../../store/slices/user.slice';
import styles from './SignInPage.module.css';

const SignInPage = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<ISignInRequest>();
	const [signIn, { isLoading, isError, isSuccess }] = useSignInMutation();
	const [successMsg, setSuccessMsg] = useState('');
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const onSubmit = async (data: ISignInRequest) => {
		try {
			const response = await signIn(data).unwrap();

			localStorage.setItem(
				ELocalStorageKeys.ACCESS_TOKEN,
				response.tokens.accessToken,
			);
			localStorage.setItem(
				ELocalStorageKeys.REFRESH_TOKEN,
				response.tokens.refreshToken,
			);

			const userData = {
				...response.user,
				createdAt: String(response.user.createdAt),
				updatedAt: String(response.user.updatedAt),
			};

			dispatch(userSliceActions.setUser(userData));

			localStorage.setItem('user', JSON.stringify(userData));

			setSuccessMsg('Successfully signed in!');
			navigate('/');
		} catch {}
	};

	return (
		<div className={styles.container}>
			<div className={styles.formContainer}>
				<button
					type='button'
					className={styles.closeButton}
					onClick={() => navigate('/')}
					aria-label='Close'
				>
					×
				</button>
				<h2 className={styles.title}>Sign In</h2>
				<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
					<div className={styles.inputGroup}>
						<label className={styles.label}>Email</label>
						<input
							type='email'
							{...register('email', {
								required: 'Email is required',
								pattern: {
									value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
									message: 'Invalid email address',
								},
							})}
							className={`${styles.input} ${errors.email ? styles.error : ''}`}
						/>
						{errors.email && (
							<span className={styles.errorMessage}>
								{errors.email.message}
							</span>
						)}
					</div>
					<div className={styles.inputGroup}>
						<label className={styles.label}>Password</label>
						<input
							type='password'
							{...register('password', {
								required: 'Password is required',
								minLength: {
									value: 6,
									message: 'Password must be at least 6 characters',
								},
							})}
							className={`${styles.input} ${
								errors.password ? styles.error : ''
							}`}
						/>
						{errors.password && (
							<span className={styles.errorMessage}>
								{errors.password.message}
							</span>
						)}
					</div>
					<button
						type='submit'
						className={styles.submitButton}
						disabled={isLoading}
					>
						{isLoading ? 'Signing in...' : 'Sign In'}
					</button>
				</form>
				{isLoading && (
					<div className={styles.loadingMessage}>Signing in...</div>
				)}
				{isError && (
					<div className={styles.errorMessage}>
						Sign in failed. Please try again.
					</div>
				)}
				{isSuccess && <div className={styles.successMessage}>{successMsg}</div>}

				<div className={styles.switchMode}>
					Don't have an account?{' '}
					<button
						type='button'
						className={styles.switchButton}
						onClick={() => navigate('/auth/sign-up')}
					>
						Sign Up
					</button>
				</div>
			</div>
		</div>
	);
};

export default SignInPage;
