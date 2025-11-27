const express = require("express");
const serveIndex = require("serve-index");
const path = require("path");
const app = express();

const PORT = 3000;
const SHARE_DIR = path.join(__dirname, "shared");

app.use("/", express.static(SHARE_DIR));
app.use("/", serveIndex(SHARE_DIR));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server at http://0.0.0.0:${PORT}`);
});
