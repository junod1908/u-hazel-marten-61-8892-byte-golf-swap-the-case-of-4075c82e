const fs=require("fs"),name=fs.readdirSync("/input")[0];
fs.writeFileSync("/output/"+name.slice(0,-3)+".out",fs.readFileSync("/input/"+name,"utf8").replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt(0)^32)));
