// Libs
import {Request, Response} from "express";

// Usecases
import {SendNotificationUseCase} from "./usecases/send-notification.usecase";

// Enums
import {NotificationSuccessCodes} from "../../common/enums/success";

// Responses
import {SuccessRepsonse} from "../../common/responses/success-response";

export class NotificationController {
  constructor(
    private readonly sendNotificationUseCase: SendNotificationUseCase
  ) {}

  async notify(req: Request, res: Response): Promise<void> {
    const {offerId, token, title, body} = req.body;
    console.log("NotificationController:notify called with", {
      offerId,
      title,
      body,
      token,
    });

    try {
      const result = await this.sendNotificationUseCase.execute({
        offerId,
        title,
        body,
        token,
      });
      const response = new SuccessRepsonse(
        "Notification sent successfully",
        NotificationSuccessCodes.NOTIFICATION_SEND_SUCCESS,
        result
      );

      res.status(200).json(response);
    } catch (error) {
      res.status(500).json(error);
    }
  }
}
