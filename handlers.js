function root(req, res) {
  res.json({ message: 'Hello from CI/CD Lab!' });
}

function health(req, res) {
  res.status(200).send('OK');
}

module.exports = { root, health };
