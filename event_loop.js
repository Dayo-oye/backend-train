// *** fs -File System Module
// Read write, delete and inspect files and directories. This is Node's way of talking to the hard drive. It has both sync(blocking ) and async (non-blocking) version of every method.


const fs = require("fs");

// * Async - preferred in servers
// fs.writeFile('hello.txt', 'Hello Nigeria', 'utf8', (err) => {
//     if(err) throw err
//     console.log('File written!');
// })


// Sync - fine for cli scripts
// fs.writeFileSync('hello.txt', 'Hello Nigeria!')
// console.log('Done (blocked until here...)');



// fs.readFile('hello.txt', 'utf8', (err, data) => {
//     if (err) throw err
//     console.log(data);
// });


// * Using Promises (cleaner with async/await)
// const fs = require('fs/promises');

// async function readIt() {
//     try{
//         const data = await fs.readFile('hell.txt', 'utf8');
//         console.log(data);
//     }catch(error){

//         console.error('Failed to read file', error.message)
//     }
// }
// readIt()


// * Check if file exists + delete
// ! You must put fs.constants, to run any of the flags.
/*
F_OK -> File exists
R_OK -> Read permission
W_OK -> Write permission
X_OK -> Execute permission

*/

// fs.access('dman.py', fs.constants.F_OK, (err) => {
//     console.log(err ? 'Does not exist' : 'File exists!');
// })


// * Delete a file
// fs.unlink('app.py', (err) => {
//     err ? console.error('Error', err.message) : console.log('Deleted');
// });

// * Read a directory
// fs.readdir('.', (err, files) => {
//     console.log(files);
// })


// fs.readdir('.', (err, files) => {
//     const pyFiles = files.filter(file => file.endsWith('.py'))
//     console.log('Python files', pyFiles);
// })

// * The Path Module in Node.js
// The path module provides utilities for working with file and directory  paths across different operating systems. It handles the between windows and unix-style paths automatically.

const path = require("path");

// windows: C:\Users\documents\file.txt
// Linux/Mac: /home/user/documents/file.txt

const fullPath = path.join('/users', 'john', 'documents', 'file.py');

// console.log(fullPath);

// const absolutePath = path.resolve("hello.txt");
// console.log(absolutePath);


// const configPath = path.resolve("src", 'config', 'app.json');
// console.log(configPath);


// path.basename() -- Gets filename

// const filePath = '/users/john/report.pdf';
// console.log(path.basename(filePath));


// console.log(path.basename(filePath, '.pdf')); // without extension

// * path.dirname() - Gets directory name
// const filePath = '/users/john/documents/hello.pdf'
// console.log(path.dirname(filePath));

// * path.extname() -- Gets file extension


// console.log(path.extname('archive.tar.gz'));

// * path.parse() -- Breaks path into components
// const filePath = '/users/john/documents/hello.pdf'
// const parsed = path.parse(filePath);

// console.log(parsed.dir);

// ** path.format -- Creates path from components
// const pathObject = {
//     dir: '/users/john/documents',
//     name: 'report',
//     ext: '.pdf',
// }


// console.log(path.format(pathObject));

// ** path.normalize() - Cleans up path
// console.log(path.normalize('/users//john/../john/documents/./hello.pdf'));
// console.log(path.normalize('C:\\projects\\..\\src\\app.js'));


// ** Platform-specific Properties

// console.log(path.sep);
// console.log(path.delimiter);
// console.log(path.win32);

//  ** The OS Module in Node.js

// The os module provides operating system-related utility methods and properties. It gives you information aabout the system your Node.js application is running on.

const os = require('os');
const { clearScreenDown } = require("readline");

// console.log(os.platform());

// Use case: Platform-specific code
// if(os.platform() === "win32"){
//     console.log("Running on Windows");
// }else{
//     console.log("Running on Unix-like system");
// }

// Getting operating system name
// console.log(os.type());

// const osType = os.type();
// Use case: More detailed OS detection
// if(osType === "Windows_NT"){
//     console.log("Windows detected");
// }else if(osType === "Darwin"){
//     console.log("macOS detected");
// }else if(osType === "Linux"){
//     console.log("Linux detected..");
// }

// os.release() Get OS version/release

// console.log(os.release());

const release = os.release(); //10.0.26100
const majorVersion = parseInt(release.split('.')[0])

if(os.platform() === 'win32' && majorVersion < 10){
    console.log('This app requires windows 10 or later');
}

// os.arch() - Get CPU Architecture.

console.log(os.arch());

// os.hostname() - Get Computer name
console.log(os.hostname());

// os.uptime()- Get system uptime in seconds
const uptimeSeconds = os.uptime();
console.log(`System uptime: ${uptimeSeconds} seconds`);

// os.cpus Get CPU core information
console.log(os.cpus());

// Get current user information
console.log(os.userInfo());

// *** the Eventss Module in Node.js -
// The events module is fundamental to node.js. It allows you to create, emit, and listen for custom events. Many built-in Node.Js modules (like HTTP, file system, Streams) inherits from the EventEmitter class.

const EventEmitter = require('events');

// Creating an Instance 
// const myEmitter = new EventEmitter()
class Logger extends EventEmitter{
    log(message){
        console.log(message);
        this.emit('logged', {message, timeStamp: Date.now() })
    }
}

const logger = new Logger();
logger.on('logged', (data) => {
    console.log('Log event received', data);
})
// Triggers Everuthing
logger.log("Hello World")