const express = require("express");
const path = require("path");
const fs = require("fs/promises");

const app = express();

const PORT = 3000;
const SHARE_DIR = path.join(__dirname, "shared");

// Serve UI files
app.use("/", express.static(path.join(__dirname, "public")));

// Serve actual shared files
app.use("/files", express.static(SHARE_DIR));

// API endpoint: returns JSON list of files
app.get("/api/list", async (req, res) => {
  try {
    const items = await fs.readdir(SHARE_DIR, { withFileTypes: true });
    const result = [];

    for (const item of items) {
      const f = path.join(SHARE_DIR, item.name);
      const stat = await fs.stat(f);

      result.push({
        name: item.name,
        isDir: item.isDirectory(),
        size: item.isDirectory() ? null : stat.size,
        modified: stat.mtime,
      });
    }

    res.json(result);
  } catch (e) {
    res.status(500).json({ error: "Could not read directory" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on http://0.0.0.0:" + PORT);
});
