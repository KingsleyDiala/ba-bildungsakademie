
export default function Form (req, res) {
  let nodemailer = require("nodemailer");
  const transporter = nodemailer.createTransport({
    port: 465,
    host: "send.one.com",
    auth: {
      user: "service@ba-bildungsakademie.de",
      pass: process.env.PASSWORD,
    },
    secure: true,
  });
  const formData = `
    <div>
    <p> New Course Registration form submission from Ba-Bildungsakademie.de </p>
      <h5> Details </h5>
      <ul>
        <li>Kursbezeichnung: ${req.body.kursbezeichnung}</li>
        <li>Vorname: ${req.body.vorname}</li>
        <li>Nachname: ${req.body.nachname}</li>
        <li>E-Mail: ${req.body.email}</li>
        <li>Telefon: ${req.body.telefon}</li>
        <li>Geburtsdatum: ${req.body.geburtsdatum}</li>
        <li>Anmerkung: ${req.body.anmerkung}</li>
      </ul>
    </div>
  `;
  const mailData = {
    from: `service@ba-bildungsakademie.de`,
    to: "service@ba-bildungsakademie.de",
    subject: `${req.body.kursbezeichnung} Anmeldung`,
    html: formData,
  };
  transporter.sendMail(mailData, function (err, info) {
    if (err) {
      console.log(err);
    } else {
      console.log(info);
    }
  });
  res.status(200).send();
};
