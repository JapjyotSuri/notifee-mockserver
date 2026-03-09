const express = require("express");
const app = express();

app.get("/user", (req, res) => {
    console.log("User requested", res);
  res.json({ name: "Japjyot Suri" });
});

// Export for Vercel
module.exports = app;