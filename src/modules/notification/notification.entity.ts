export interface INotification {
  id: string;
  offerId: string;
  title: string;
  body: string;
  token: string;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Notification implements INotification {
  constructor(probs: INotification) {
    Object.assign(this, probs);
  }

  id: string;
  offerId: string;
  title: string;
  body: string;
  token: string;
  isDeleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
