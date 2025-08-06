export interface IComment {
  _id?: string;
  blogId: string;
  userId: string;
  text: string;
  createdAt?: Date;
}
