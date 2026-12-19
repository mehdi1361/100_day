const fs = require("fs/promises");;

async function readFile() {
    const fileData = await fs.readFile("f.txt");
    return fileData;
}


async function main() {
    console.log("read file succeeded");
    const data = await readFile();
    console.log(data.toString());
}
main();