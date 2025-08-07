import {
  IUser,
  IUserResponseDto,
} from "../interfaces/user.interface";

class UserPresenter {
  public toResponse(entity: IUser): IUserResponseDto {
    return {
      id: entity.id,
      username: entity.username,
      email: entity.email,
    };
  }
}

export const userPresenter = new UserPresenter();
