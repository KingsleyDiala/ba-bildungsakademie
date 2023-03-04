export default async function Form(req, res) {
  let nodemailer = require("nodemailer");
  const transporter = nodemailer.createTransport({
    port: 465,
    host: "smtp.strato.de",
    auth: {
      user: "anmeldung@ba-bildungsakademie.com",
      pass: "@nMeLdung260122",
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
    from: `anmeldung@ba-bildungsakademie.com`,
    to: `anmeldung@ba-bildungsakademie.com`,
    subject: `Anmeldung für ${req.body.kursbezeichnung}`,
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
    })
  });
  res.status(200).send();
}
