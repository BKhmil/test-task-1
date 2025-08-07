import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout/MainLayout';
import HomePage from '../pages/HomePage/HomePage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import SignInPage from '../pages/SignInPage/SignInPage';
import SignUpPage from '../pages/SignUpPage/SignUpPage';
import TasksPage from '../pages/TasksPage/TasksPage';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';

const routes: RouteObject[] = [
	{
		path: '/',
		element: <MainLayout />,
		children: [
			{ index: true, element: <HomePage /> },
			{ 
				path: 'tasks', 
				element: (
					<ProtectedRoute>
						<TasksPage />
					</ProtectedRoute>
				) 
			},
		],
	},
	{
		path: 'auth',
		children: [
			{ path: 'sign-in', element: <SignInPage /> },
			{ path: 'sign-up', element: <SignUpPage /> },
		],
	},
	{
		path: '*',
		element: <NotFoundPage />,
	},
];

const router = createBrowserRouter(routes);
export default router;
