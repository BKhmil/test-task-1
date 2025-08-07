export interface IToken {
  id: number;
  accessToken: string;
  refreshToken: string;
  userId: number;
}

export interface ITokenPayload {
  userId: number;
  username: string;
}

export type ITokenPair = Pick<IToken, "accessToken" | "refreshToken">;
