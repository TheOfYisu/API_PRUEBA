import { IAttachmentsValit } from "./attachments.interface";
import { IUsersData } from "./users.interface";

export interface IEmailParams {
  data: IUsersData[];
  attachments: IAttachmentsValit;
}
