
export default function (req, res) {
  let nodemailer = require('nodemailer');
  const transporter = nodemailer.createTransport({
    port: 993,
    host: "smtp.strato.de",
    auth: {
      user: process.env.USERNAME,
      pass: process.env.PASSWORD,
    },
    secure: true,
  });
  const formData = `
    <div>
      <h2> ${req.body.subject}</h2>
      <ul>
        <li>Vollständiger Name: ${req.body.name}</li>
        <li>E-Mail: ${req.body.email}</li>
        <li>Nachricht: ${req.body.message}</li>
      </ul>
    </div>
  `;
  const mailData = {
    from: "test@hairbase.shop",
    to: "test@hairbase.shop",
    subject: `Neues Kontaktformular Einreichung von ${req.body.name}`,
    html: formData,
  };
  transporter.sendMail(mailData, function (err, info) {
    if (err) {
      console.log(err);
    } else {
      console.log('Sucessfull');
      console.log(info);
    }
  })
  res.status(200);
}