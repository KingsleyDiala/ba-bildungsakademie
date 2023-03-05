export default async function GutscheinFormular (req, res) {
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
    <p> New GutscheinFormular form submission from Ba-Bildungsakademie.de </p>
      <h4>Form Details</h4>
      <ul>
        <li>Vorname: ${req.body.vorname}</li>
        <li>Nachname: ${req.body.nachname}</li>
        <li>Geburtsdatum: ${req.body.geburtsdatum}</li>
        <li>Kunden/BG-Nummer: ${req.body.Kunden_BG_Nummer}</li>
        <li>Anschrift: ${req.body.anschrift}</li>
        <li>E-mail-Adresse: ${req.body.email}</li>
        <li>Sind Sie arbeitslos?: ${req.body.arbeitslos}</li>
        <li>Bekommen Sie ALG I / ALG II?: ${req.body.ALG1}</li>
        <li>Benötigen Sie Unterstützung bei der Jobsuche?: ${
          req.body.jobsuche
        }</li>
        <li>Benötigen Sie Unterstützung bei Behörden?: ${req.body.behorden}</li>
        <li>Benötigen Sie Hilfe bei Bewerbungen?: ${req.body.bewerbung}</li>
        <li>Suchen Sie eine Wohnung?: ${req.body.wohnungsuche}</li>
        <li>Sie möchten Ihren Beruf wechseln, wissen aber nicht, in welche
                Richtung Sie gehen sollen?: ${req.body.beruf_wechseln}</li>
        <li>Möchten Sie an einer Maßnahme teilnehmen, die Ihnen bei Ihren
                Bedürfnissen hilft?: ${req.body.massnahme_teilnehmen}</li>
        <li>Welche Maßnahme interessiert Sie? Bitte schreiben Sie diese in das
              nachstehen Feld: ${req.body.massnahmen_interesse}</li>
        <li>Datenschutzerklärung: ${
          req.body.datenschutzerklärung ? "Angenommen" : "Nicht Angenommen"
        }</li>
      </ul>
    </div>
  `;
  const mailData = {
    from: `service@ba-bildungsakademie.de`,
    to: "service@ba-bildungsakademie.de",
    subject: `Neuer Gutschein Antrag von ${req.body.vorname} ${req.body.nachname}`,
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
    res.status(200).send();
  })
}