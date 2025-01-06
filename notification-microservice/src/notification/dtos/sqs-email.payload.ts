export class SQSEmailPayload {
  email: string;
  subject: string;
  body: string;

  constructor(email: string, subject: string, body: string) {
    this.email = email;
    this.subject = subject;
    this.body = body;
  }
}
