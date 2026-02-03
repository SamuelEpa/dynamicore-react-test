export type User = {
  name: string;
  age?: number;
};

export interface PropsUserList {
  users: User[];
}