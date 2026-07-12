"use server";

import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  throw new Error("Missing RESEND_API_KEY");
}

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { error: "Missing required fields" };
  }

  const emailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eaeaeb; border-radius: 8px;">
      <h2 style="color: #333; margin-bottom: 20px;">New Contact Message</h2>
      <p style="color: #555; font-size: 16px;"><strong>Name:</strong> ${name}</p>
      <p style="color: #555; font-size: 16px;"><strong>Email:</strong> ${email}</p>
      <div style="margin-top: 20px; padding: 15px; background-color: #f9f9f9; border-left: 4px solid #000; border-radius: 4px;">
        <p style="color: #333; font-size: 15px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
      </div>
      <p style="color: #999; font-size: 12px; margin-top: 30px;">Sent from Naseem Portfolio Contact Form</p>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["naseemnizam007@gmail.com"],
      reply_to: email,
      subject: `New Project Inquiry from ${name}`,
      html: emailHtml,
    });

    if (error) {
      return { error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    return { error: "Failed to send email" };
  }
}
