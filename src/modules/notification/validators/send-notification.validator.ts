// Libs
import Joi from "joi";

// Errors
import {ErrorResponse} from "../../../common/responses/error-response";

// Enums
import {NotificationErrorCodes} from "../../../common/enums/errors";

// MongoDB ObjectId regex
const objectIdRegex = /^[0-9a-fA-F]{24}$/;

// Schemas
const sendNotificationSchema = Joi.object({
  offerId: Joi.string().pattern(objectIdRegex).required().messages({
    "string.base": `"offerId" should be a type of 'string'`,
    "string.empty": `"offerId" cannot be an empty field`,
    "string.pattern.base": `"offerId" must be a valid MongoDB ObjectId`,
    "any.required": `"offerId" is a required field`,
  }),
  token: Joi.string().trim().min(3).required().messages({
    "string.base": `"token" should be a type of 'string'`,
    "string.empty": `"token" cannot be an empty field`,
    "string.min": `"token" should have a minimum length of {#limit}`,
    "any.required": `"token" is a required field`,
  }),
  title: Joi.string().min(1).max(255).required().messages({
    "string.base": `"title" should be a type of 'string'`,
    "string.empty": `"title" cannot be an empty field`,
    "string.min": `"title" should have a minimum length of {#limit}`,
    "string.max": `"title" should have a maximum length of {#limit}`,
    "any.required": `"title" is a required field`,
  }),
  body: Joi.string().min(1).max(1000).required().messages({
    "string.base": `"body" should be a type of 'string'`,
    "string.empty": `"body" cannot be an empty field`,
    "string.min": `"body" should have a minimum length of {#limit}`,
    "string.max": `"body" should have a maximum length of {#limit}`,
    "any.required": `"body" is a required field`,
  }),
});

export type SendNotificationInput = {
  offerId: string;
  token: string;
  title: string;
  body: string;
};

export class SendNotificationValidator {
  static validate(data: SendNotificationInput): void {
    const {error} = sendNotificationSchema.validate(data, {abortEarly: true});

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");

      throw new ErrorResponse(
        errorMessage,
        NotificationErrorCodes.NOTIFICATION_INVALID_PAYLOAD
      );
    }
  }
}
