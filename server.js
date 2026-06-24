const express = require("express");
const app = express();

// Environment PORT fallback
const PORT = process.env.PORT || 5900;

// In-memory installed extensions (NO FILES)
const installed = {};

// 4-digit PIN generator
function generatePin() {
  return Math.floor(1000 + Math.random() * 9000);
}

/**
 * SEARCH EXTENSIONS
 */
app.get("/search-extension", (req, res) => {
  res.json({
    available: [
      "pin-extension",
      "generatedpin-extension"
    ]
  });
});

/**
 * INSTALL EXTENSION (memory only)
 */
app.get("/install/:name", (req, res) => {
  const name = req.params.name;

  installed[name] = true;

  res.json({
    status: "installed",
    extension: name
  });
});

/**
 * CHECK FUNCTION
 */
function isInstalled(name) {
  return installed[name] === true;
}

/**
 * /generate-pin (requires install)
 */
app.get("/generate-pin", (req, res) => {
  if (!isInstalled("pin-extension")) {
    return res.json({
      error: "/generate-pin not installed",
      hint: "/install/pin-extension"
    });
  }

  res.json({
    pin: generatePin()
  });
});

/**
 * /generatedpin (requires install)
 */
app.get("/generatedpin", (req, res) => {
  if (!isInstalled("generatedpin-extension")) {
    return res.json({
      error: "/generatedpin not installed",
      hint: "/install/generatedpin-extension"
    });
  }

  res.json({
    pin: generatePin()
  });
});

/**
 * START SERVER
 */
app.listen(PORT, "0.0.0.0", () => {
  console.log(`server running on http://127.0.0.1:5900`);
});
