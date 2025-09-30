// Services
import {FirebaseAdminService} from "./firebase-admin.service";

// Interfaces
import {
  IFirebasePayLoad,
  INotificationSender,
} from "../../modules/notification/notification-sender.interface";

export class FirebaseNotificationSender implements INotificationSender {
  constructor() {}

  async sendToUser(payload: IFirebasePayLoad): Promise<void> {
    console.log(`Firebase Service is on sending notifications for user... `);

    await FirebaseAdminService.getMessaging().send(payload);
    console.log("Firebase service has sent the notification successfully.");
  }
}
