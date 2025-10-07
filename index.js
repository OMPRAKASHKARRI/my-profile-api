// index.js
const express = require("express");
const app = express();

app.get("/profile", (req, res) => {
  const profileData = {
    profile_details: {
      name: "OM PRAKASH",
      profile_image_url: "https://assets.ccbp.in/frontend/react-js/male-avatar-img.png",
      short_bio: "Frontend Developer passionate about building web apps"
    }
  };

  res.json(profileData);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
