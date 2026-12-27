const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const output = text.replace(/[a-z]/gi, (c) => String.fromCharCode(c.charCodeAt(0) ^ 32));
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", output);
