import { Thankyou } from '../../src/components/component';

export default async function Contact (req, res) {
  let nodemailer = require("nodemailer");
  const transporter = nodemailer.createTransport({
    port: 465,
    host: "send.one.com",
    auth: {
      user: "service@ba-bildungsakademie.de",
      pass: "BA@B1ldungsAkadem!",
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
    from: `service@ba-bildungsakademie.de`,
    to: "service@ba-bildungsakademie.de",
    subject: `${req.body.subject}`,
    html: formData,
  };
  await new Promise((resolve, reject) => {
    transporter.sendMail(mailData, function (err, info) {
      if (err) {
        console.log(err);
        reject(err);
      } else {
        resolve(info);
      }
    });
  });
  res.status(200).send(<Thankyou />);
}