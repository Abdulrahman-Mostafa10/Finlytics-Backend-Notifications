// Libs
import {Router} from "express";

// Controllers
import {NotificationController} from "./notification.controller";

// Middlewares
import {CreateValidationMiddleware} from "../../middlewares/validation.middleware";

// Validators
import {SendNotificationValidator} from "./validators/send-notification.validator";

export class NotificationRouter {
  public router: Router;

  constructor(private readonly notificationController: NotificationController) {
    this.router = Router();
    this.routes();
  }

  private routes(): void {
    this.router.post(
      "/",
      CreateValidationMiddleware(SendNotificationValidator.validate),
      async (req, res) => await this.notificationController.notify(req, res)
    );
  }
}
