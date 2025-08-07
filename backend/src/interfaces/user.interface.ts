import { ITokenPair } from './token.interface';

export interface IUser {
	id: number;
	username: string;
	email: string;
	password: string;
}

export type IUserResponseDto = Pick<IUser, 'id' | 'username' | 'email'>;

export type ISignUpRequestDto = Pick<IUser, 'email' | 'password' | 'username'>;

export type ISignInRequestDto = Pick<IUser, 'email' | 'password'>;

export type ISignInResponseDto = {
	user: IUserResponseDto;
	tokens: ITokenPair;
};
