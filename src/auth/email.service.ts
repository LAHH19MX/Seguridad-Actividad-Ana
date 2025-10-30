import { Injectable } from '@nestjs/common';
import nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter = nodemailer.createTransport({
    host: 'smtp.sendgrid.net',
    port: 587,
    secure: false,
    auth: {
      user: 'apikey',
      pass: process.env.SENDGRID_API_KEY,
    },
    logger: String(process.env.SMTP_DEBUG || 'false') === 'true',
    debug: String(process.env.SMTP_DEBUG || 'false') === 'true',
  });

  async sendMail(to: string, subject: string, html: string) {
    const info = await this.transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@example.com',
      to,
      subject,
      html,
    });

    if (String(process.env.SMTP_DEBUG || 'false') === 'true') {
      console.log('Email sent:', info.messageId);
    }
    return info;
  }
}
