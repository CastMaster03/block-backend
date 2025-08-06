export interface IBlog {
  _id?: string;
  title: string;
  description?: string;
  mediaUrl?: string;
  createdBy: string;
  likes?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}
