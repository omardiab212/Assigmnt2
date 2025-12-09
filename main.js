const path = require("node:path");
const Event = require("node:events");
const eventEmitter = new Event;
const fs = require("node:fs");
const fsPromise = require("node:fs/promises");
const { log } = require("node:console");

// ################### Q1 ###################
console.log("\n ################### Q1 ################### \n");


function fileAndDirPath() {
    console.log({ File: __filename, Dir: __dirname });
}

fileAndDirPath();


// ################### Q2 ###################
console.log("\n ################### Q2 ################### \n");

const mainPath = __filename;
function getFileName(filePath) {
    return path.basename(filePath)
}
console.log(getFileName(mainPath));

// ################### Q3 ###################
console.log("\n ################### Q3 ################### \n");

const mainObj = {
    root: 'D:\\',
    dir: 'D:\\Backend\\Assigments\\Omar Ehab -C45 Tue & Fri 7 - 10  offline - Assignment2  01025981217',
    base: 'main.js',
    ext: '.js',
    name: 'main'
}

function getPathFromObj(obj) {
    return path.format(obj);
}
console.log(getPathFromObj(mainObj));

// ################### Q4 ###################
console.log("\n ################### Q4 ################### \n");

function fileExtention(filePath) {
    return path.extname(filePath)
}
console.log(fileExtention(mainPath));

// ################### Q5 ###################
console.log("\n ################### Q5 ################### \n");

function parse(filePath) {
    const parseData = path.parse(filePath)
    return { Name: parseData.name, Ext: parseData.ext }
}

console.log(parse(mainPath));

// ################### Q6 ###################
console.log("\n ################### Q6 ################### \n");

function isAbsolute(filePath) {
    return path.isAbsolute(filePath)
}

console.log(isAbsolute(mainPath));

// ################### Q7 ###################
console.log("\n ################### Q7 ################### \n");

const folder = "src";
const folder2 = "components";
const app = "App.js";

function joinSegments(...segments) {
  return path.join(...segments);
}

console.log(joinSegments(folder,folder2,app));

// ################### Q8 ###################
console.log("\n ################### Q8 ################### \n");

const relativePath = "./index.js"

function AbsolutePath(filePath) {
    return path.resolve(filePath)
}

console.log(AbsolutePath(relativePath));

// ################### Q9 ###################
console.log("\n ################### Q9 ################### \n");
 
const filePath1="/folder1" ;
const filePath2 = "folder2/file.txt"

function twoPath(path1 , path2) {
    return path.join(path1 , path2)
}

console.log(twoPath(filePath1 , filePath2));

// ################### Q10 ###################
console.log("\n ################### Q10 ################### \n");
 
const deletedPath = "/path/to/file.txt"

function isDeleted(filePath) {
    if(fs.existsSync(filePath) == false)
    {
        console.log("there is no file to delete ");
    }

    else
        fs.unlink(filePath , ()=>{
      console.log("The file.txt is deleted.");
      
    })
}

isDeleted(deletedPath)

// ################### Q11 ###################
console.log("\n ################### Q11 ################### \n");

function makeFolder() {
    return fs.mkdir("./folder" ,()=> {
        console.log("Success");
        
    } )
}

makeFolder()


// ################### Q12 ###################
console.log("\n ################### Q12 ################### \n");

  eventEmitter.on("start" ,()=>{
    console.log("Welcome event triggered!");
})

eventEmitter.emit("start")

// ################### Q13 ###################
console.log("\n ################### Q13 ################### \n");

  eventEmitter.on("login" ,(userName)=>{
    console.log(`User logged in: ${userName} `);
})

eventEmitter.emit("login" , "Ahmed")

// ################### Q14 ###################
console.log("\n ################### Q14 ################### \n");

const notePath = path.resolve("./note.txt")
async function read(filePath) {
    const data = await fs.readFileSync(filePath , {encoding:"utf-8"} )
    console.log(`the file content => ${data}`);    
}
 
read(notePath)

// ################### Q15 ###################
console.log("\n ################### Q15 ################### \n");

const writePath = path.resolve("./write.txt")
fs.writeFile(writePath , "Async save"   ,(err)=>{if (err) {
    console.log(err);
    
}})

// ################### Q16 ###################
console.log("\n ################### Q16 ################### \n");

const exist =  fs.existsSync(notePath);
console.log(exist);

// ################### Q17 ###################
console.log("\n ################### Q17 ################### \n");

const os = require('os');

function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(getOSInfo());


