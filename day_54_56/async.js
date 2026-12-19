// const fs = require("fs");
const fs = require("fs/promises");  ;


// function readFile() {
//     fileData = fs.readFile("f.txt", function (error, fileData) {
//         console.log("read file async");
//         console.log(fileData.toString());
//     });
//     console.log("read file succeeded");
// }


function readFile(){
    fs.readFile("f1.txt").then(function (fileData) {
        console.log("read async");
        console.log(fileData.toString());
    }).catch(function (error) {
        console.log(`error raise in async when read f1.txt file, ${error}`);
    });

    fs.readFile("f.txt").then(function (fileData) {
        console.log("read async");
        console.log(fileData.toString());
    }).catch(function (error) {
        console.log(`error raise in async when read f.txt file, ${error}`);
    });
    console.log("read file succeeded");
}

readFile();