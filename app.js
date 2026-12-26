const express = require('express');
const { root, health } = require('./handlers');
const app = express();

app.get('/', root);
app.get('/health', health);

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}
