import { createApi } from '@reduxjs/toolkit/query/react';
import { EHttpMethod } from '../../enums/http-method.enum';
import { ELocalStorageKeys } from '../../enums/local-storage-keys.enum';
import { createBaseQueryWithReauth } from '../../helpers/api.helper';
import type {
	ITask,
	ITaskListQuery,
	ITaskListResponse,
} from '../../interfaces/task.interface';

export const taskApi = createApi({
	reducerPath: 'taskApi',
	baseQuery: createBaseQueryWithReauth(
		'http://localhost:5000/api/users/me/tasks/',
	),
	endpoints: (builder) => ({
		getTasks: builder.query<ITaskListResponse, ITaskListQuery>({
			query: (params) => {
				const accessToken = localStorage.getItem(
					ELocalStorageKeys.ACCESS_TOKEN,
				);
				return {
					url: '',
					method: EHttpMethod.GET,
					params,
					headers: { Authorization: `Bearer ${accessToken}` },
				};
			},
		}),
		getTaskById: builder.query<ITask, string>({
			query: (id) => {
				const accessToken = localStorage.getItem(
					ELocalStorageKeys.ACCESS_TOKEN,
				);
				return {
					url: id,
					method: EHttpMethod.GET,
					headers: { Authorization: `Bearer ${accessToken}` },
				};
			},
		}),
		createTask: builder.mutation<ITask, Omit<ITask, 'id'>>({
			query: (body) => {
				const accessToken = localStorage.getItem(
					ELocalStorageKeys.ACCESS_TOKEN,
				);
				return {
					url: '',
					method: EHttpMethod.POST,
					body,
					headers: { Authorization: `Bearer ${accessToken}` },
				};
			},
		}),
		updateTask: builder.mutation<ITask, { id: string; data: Partial<ITask> }>({
			query: ({ id, data }) => {
				const accessToken = localStorage.getItem(
					ELocalStorageKeys.ACCESS_TOKEN,
				);
				return {
					url: id,
					method: EHttpMethod.PUT,
					body: data,
					headers: { Authorization: `Bearer ${accessToken}` },
				};
			},
		}),
		deleteTask: builder.mutation<void, string>({
			query: (id) => {
				const accessToken = localStorage.getItem(
					ELocalStorageKeys.ACCESS_TOKEN,
				);
				return {
					url: id,
					method: EHttpMethod.DELETE,
					headers: { Authorization: `Bearer ${accessToken}` },
				};
			},
		}),
	}),
});

export const {
	useGetTasksQuery,
	useGetTaskByIdQuery,
	useCreateTaskMutation,
	useUpdateTaskMutation,
	useDeleteTaskMutation,
} = taskApi;
