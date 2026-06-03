// * The Path Module in Node.js
// The path module provides utilities for working with file and directory  paths across different operating systems. It handles the between windows and unix-style paths automatically.

// const path = require("path");

// windows: C:\Users\documents\file.txt
// Linux/Mac: /home/user/documents/file.txt

// const fullPath = path.join('/users', 'john', 'documents', 'file.py');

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



// ** The OS Module in Node.js 

// The os module provides operating system-related utility methods and properties. It gives you information about the system your Node.js application is running on.


const os = require('os');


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

// const release = os.release(); // 10.0.22000
// const majorVersion = parseInt(release.split('.')[0])

// if(os.platform() === 'win32' && majorVersion < 10){
//     console.log('This app requires windows 10 or later');
// }

// os.arch() - Get CPU architecture.
// console.log(os.arch());


// os.hostname() - Get computer name
// console.log(os.hostname());

// os.uptime() - System uptime in seconds

// const uptimeSeconds = os.uptime();
// console.log(`System uptime: ${uptimeSeconds} seconds`);


// os.cpus() Get CPU core information
// const cpus = os;
// console.log(cpus);

// Get current user information
// console.log(os.userInfo());


// *** The Events Module in Node.js -
// The events module is fundamental to Node.js. It allows you to create, emit, and listen for custom events. Many built-in Node.js modules (like HTTP, File System, Streams) inherits from the EventEmitter class.




// Creating an Instance
// const myEmitter = new EventEmitter()


// 0R extend your own class

// class Logger extends EventEmitter{
//     /*
//         * -> .emit()
//         * -> .on()
//         * -> .once()
//     */
//     log(message){
//         console.log(message);
//         this.emit('logged', {message, timeStamp: Date.now() })
//     }
// }


// const logger = new Logger();
// logger.on('logged', (data) => {
//     console.log('Log event received', data);
// })

// Trigger Everything
// logger.log("Hello World");



// * In Nodejs, an Event Emitter is a core module that handles the flow of events in your application. It is the backbone of Node's asynchronous, event-driven architecture.
const EventEmitter = require('events');

// Create an instance of the emitter
// const myEmitter = new EventEmitter();

// Set up a listener (The Subscriber)
// myEmitter.on('userSignup', (username, email) => {
//     console.log(`Welcome email sent to ${username} at ${email}`);
// });

// console.log("A user is signing up....");
// myEmitter.emit('userSignup', 'Ayo', "ayom@mail.com");


const emitter = new EventEmitter();


// The '.on' method listen for a specific event name
// emitter.on('greet', () => {
//     console.log("Hello");
// });
// emitter.emit('greet')



// emitter.on('user-login', (username, time) => {
//     console.log(`${username} logged in at ${time}`);
// })



// emitter.emit('user-login', 'Bola', new Date().toISOString())

// ------------------------------------------------------------------------------------------------

// ** CommonJS vs ES Modules
// In Node.js there are two primary ways to package and share code. CommonJS (CJS) is the original, legacy system, while ECMAScript, module (ESM) is the modern standard that is now the preferred approach for new project.


// * CommonJS (require/module.exports)
// This is the traditional system in Node.js modules are loaded synchronously, meaning they execute one after another in a blocking manner. By default, .js files are treated as CommonJS.

// -> Exporting: module.exports = or exports. to share function, objects, or variables.
// -> Importing: require('./path/to/file') to load a module.

// ** ES Modules (import/export)
// This is the official JavaScript standard. Modules are loaded asychronously, which is better for performance. It also enables modern optimizations like "tree-shaking" to eliminate dead code. To use ESM, you can use the .mjs file extension or set "type:module" in your package.json.

// Exporting: export default (for one main thing) or export{...} (for multiple items).
// Importing: import ... from './path/to/file.js' (note the .js extension is required).



// ** Promise.all()
function fetchUser(id){
    console.log(`${new Date().toISOString()} Starting to fetch user ${id}`)
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`${new Date().toISOString()} Finished fetching user ${id}`)
            resolve({id: id, name: "Deewhy"});
        }, 4000)
    });
};

function fetchPosts(userId){
    console.log(`${new Date().toISOString()} Starting to fetch user ${userId}`)
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`${new Date().toISOString()} Finished fetching posts ${id}`)
            resolve({Postid: 1, title: "Deewhy's First Post"});
        }, 4000)
    });
};

function fetchFriends(userId){
    console.log(`${new Date().toISOString()} Starting to fetch friends....`)
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`${new Date().toISOString()} Finished fetching friends ${userId}`)
            resolve(["Deewhy", "BS", "Nath"]);
        }, 9000)
    });
};

async function loadUserProfileWithAll(){
    // This will start a hidden stopwatch in JS
    console.time("")
    // ! We warap our code in try...catch block. Because we are dealing with network requests that could fail, this ensures that if anything goes wrong, our app doesn't crash entirely
    try {
        // * This is built-in Javascript method that takes an array of Promises and fires them all at the exact time. It waits until every single one is finished before moving to the next line.
        // await: This pauses the loadUserProfileWithAll function until promise.all is 100% finished.
        const [user, post, friends] = await Promise.all([
            fetchUser(1),
            fetchPosts(1),
            fetchFriends(1),
        ]);

        console.log('/n---User Profile loaded Successfully ---')
        console.log('User:', user)
        console.log('Posts:', posts)
        console.log('Friends', friends)
    }
}