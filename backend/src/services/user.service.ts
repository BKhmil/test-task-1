import { ApiError } from '../errors/api.error';
import { IUserResponseDto } from "../interfaces/user.interface";
import { userRepository } from "../repositories/user.repository";
import { userPresenter } from "../presenters/user.presenter";

class UserService {
	public async getMe(
		userId: number,
	): Promise<IUserResponseDto> {
		const user = await userRepository.getById(userId);
		if (!user) throw new ApiError('User not found', 404);
		return userPresenter.toResponse(user);
	}
}

export const userService = new UserService();
