const nodemailer = require("nodemailer");

exports.sendEmailNotification = async (event) => {
  const { email, subject, body } = JSON.parse(event.body);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: email,
    subject: subject,
    text: body,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("mail sent:", info.response);
    return {
      statusCode: 200,
      body: JSON.stringify({ message: "mail sent" }),
    };
  } catch (error) {
    console.error("Error al enviar correo:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Error sending mail",
        error: error.message,
      }),
    };
  }
};
