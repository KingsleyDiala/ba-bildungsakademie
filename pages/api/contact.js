import { Thankyou } from '../../src/components/component';

export default function Contact (req, res) {
  let nodemailer = require('nodemailer');
  const transporter = nodemailer.createTransport({
    port: 465,
    host: "smtp.strato.de",
    auth: {
      user: "test@hairbase.shop",
      pass: process.env.PASSWORD,
    },
    secure: true,
  });
  const formData = `
    <div>
    <p> New contact form submission from Ba-Bildungsakademie.de </p>
      <h4>Betreff: ${req.body.subject}</h4>
      <h5> Email Details </h5>
      <ul>
        <li>Vollständiger Name: ${req.body.name}</li>
        <li>E-Mail: ${req.body.email}</li>
        <li>Nachricht: ${req.body.message}</li>
      </ul>
    </div>
  `;
  const mailData = {
    from: `test@hairbase.shop`,
    to: "test@hairbase.shop",
    subject: `${req.body.subject}`,
    html: formData,
  };
  transporter.sendMail(mailData, function (err, info) {
    if (err) {
      console.log(err);
    } else {
      console.log(info);
    }
  })
  res.status(200).send(<Thankyou />);
}