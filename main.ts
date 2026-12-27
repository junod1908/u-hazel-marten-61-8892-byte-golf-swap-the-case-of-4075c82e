const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if ((b | 32) >= 97 && (b | 32) <= 122) data[i] = b ^ 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
