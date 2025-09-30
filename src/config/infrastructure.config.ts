// Libs
import * as admin from "firebase-admin";

// Services
import {FirebaseAdminService} from "../services/firebase/firebase-admin.service";
import {FirebaseNotificationSender} from "../services/firebase/firebase-notification-sender.service";

// Interfaces
import {IFireBaseConfiguration} from "../modules/notification/notification-sender.interface";

// Usecases
import {SendNotificationUseCase} from "../modules/notification/usecases/send-notification.usecase";

// Controllers
import {NotificationController} from "../modules/notification/notification.controller";

// Routes
import {NotificationRouter} from "../modules/notification/notification.route";

// Environment Config
import {config} from "./config";

export interface InfrastructureConfig {
  fireBaseApp: admin.app.App;
  notificationRouter: NotificationRouter;
}

export class InfrastructureConfigBuilder {
  private static instance: InfrastructureConfigBuilder;
  private fireBaseConfiguration: IFireBaseConfiguration;

  private constructor() {
    this.fireBaseConfiguration = config.firebase;
  }

  static getInstance(): InfrastructureConfigBuilder {
    if (!InfrastructureConfigBuilder.instance) {
      InfrastructureConfigBuilder.instance = new InfrastructureConfigBuilder();
    }
    return InfrastructureConfigBuilder.instance;
  }

  build(): InfrastructureConfig {
    // Initialize Firebase Admin Service
    const firebaseAdminService = new FirebaseAdminService(
      this.fireBaseConfiguration
    );
    const fireBaseApp = firebaseAdminService.init();

    const firebaseNotificationSender = new FirebaseNotificationSender();

    // Initialize Usecases
    const sendNotificationUseCase = new SendNotificationUseCase(
      firebaseNotificationSender
    );

    // Initialize Controllers
    const notificationController = new NotificationController(
      sendNotificationUseCase
    );

    // Initialize Routers
    const notificationRouter = new NotificationRouter(notificationController);

    return {
      fireBaseApp,
      notificationRouter,
    };
  }
}

// Get Infrastructure Configuration
export const getInfrastructureConfig = (): InfrastructureConfig => {
  return InfrastructureConfigBuilder.getInstance().build();
};
