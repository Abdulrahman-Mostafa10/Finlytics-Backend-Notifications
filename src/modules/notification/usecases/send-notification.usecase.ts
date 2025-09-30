// Entities
import {Notification} from "../notification.entity";

// Interfaces
import {IFirebasePayLoad} from "../notification-sender.interface";

// Services
import {FirebaseNotificationSender} from "../../../services/firebase/firebase-notification-sender.service";

export class SendNotificationUseCase {
  constructor(
    private readonly notificationSender: FirebaseNotificationSender
  ) {}

  async execute(data: Partial<Notification>): Promise<boolean> {
    console.log(`Starting to send a notification...`);
    // TODO: Check the user's id exists from the users' microservice

    const payload: IFirebasePayLoad = {
      token: data.token,
      notification: {
        title: data.title,
        body: data.body,
      },
      data: {
        offerId: data.offerId,
      },
      android: {
        notification: {
          sound: "default",
        },
      },
    };

    await this.notificationSender.sendToUser(payload);
    console.log(`Notification sent successfully`);
    return true;
  }
}
