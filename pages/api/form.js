
export default function Handler(req, res) {
  const body = req.body;
  console.log(`body: `, body);

  // Guard clause checks for for valid form data
  if (!body.name || !body.email || !body.subject || !body.message) {
    return res.status(400).json({data: `Missing values`})
  }
  res.status(200).json({ data: body.name})
};
