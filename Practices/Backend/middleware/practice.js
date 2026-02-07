import* as fs from "node:fs/promises";

console.log('Current directory:', process.cwd());
console.log("start");
fs.readFile('test.txt', "utf-8", (err, data) => {
    if(err) throw err;
    console.log("file content : ", data);
})

console.log("End");