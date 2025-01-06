import { EmailTemplateType } from "src/notification/consts/notification.const";

export interface SendEmailDto {
    to: string;
    accessKey:string;
    type: EmailTemplateType;
}