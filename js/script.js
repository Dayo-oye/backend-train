// Callbacks
// A callback is a function passed as an argument to another funtion, which is then executed after some operation is completed. Meaninng that, Its a way to ensure certaiin code doesn't exzecute until code has finished execution.

// function greet(name, callback){
//     console.log(`Hello ${name}`);
//     callback()
// }

// function sayGoodbye(){
//     console.log("Goodbye!");
// }

// greet("Deewhy", sayGoodbye)

// const numbers = [1, 2, 3, 4, 5]
// The callback: for every number it finds, it pauses and runs your callback functio, handling it the current number (as num). The callback multiplies it by 2 and prints it.
// numbers.forEach(function(num) {
//     console.log(num * 2);
// })

// ! Custom synchronous callback example
// function calculate(a, b, operation){
//     return operation(a, b);
// }

// const add = (x, y) => x+y;
// const multiply = (x, y) => x * y;
// console.log(calculate(3, 5, add));

// function calculateFinalPrice(cartTotal, discountRule){
//     const finalPrice = discountRule(cartTotal);
//     return finalPrice;
// }


// const holidaySale = (total) => total * 0.80; 
// const blackFridaySale = (total) => total * 0.50;

// const userCartTotal = 100;
// console.log(calculateFinalPrice(userCartTotal, holidaySale));

// * PROMISE
// A promise is an object representing the eventual completion or failure of an asynchronous operation. This of it as a placeholder to a value that doesn't exist in the furute.

// **STATES OF A PROMISE
//  -> Pending: Initial State, neither fulfilled nor rejected
//  -> FUlfilled: Operation completed successfully
//  -> Rejected: Operation failed

// ** Creating a BASIC Promise

const myPromise = new Promise((resolve, reject) => {
    setTimeout( () => {
        const success = false;

        if(success){
            resolve("Operation completed successfully");
        } else{
            reject("Something went wrong!");
        }
    }, 5000)
});

myPromise.then(result => {
    console.log("Success:", result);
}).catch(error => {
    console.log("Error:", error);
}).finally(() => {
    console.log("Promise settled (either fulfilled or rejected")
})

// ** Fetching User data

// function fetchUserData(userId) {
//     return new Promise((resolve, reject) => {
//         console.log(`Fetching user data with ID ${userId}`)

//         setTimeout(() => {
//             const users = {
//                 1: {
//                     id: 1,
//                     name: "Ada Lovelace",
//                     specialty: "Algorithms"
//                 },
//                 2: {
//                     id: 2,
//                     name: "Grace Hopper",
//                     specialty: "Compiler Design"
//                 },
//                 2: {
//                     id: 3,
//                     name: "Linus Torvalds",
//                     specialty: "Operating Systems"
//                 },
//                 3: {
//                     id: 4,
//                     name: "Margaret Hamilton",
//                     specialty: "Software Engineering"
//                 },
//                 4: {
//                     id: 5,
//                     name: "James Gosling",
//                     specialty: "Java Development"
//                 },
//                 5: {
//                     id: 6,
//                     name: "Guido van Rossum",
//                     specialty: "Python Development"
//                 },
//                 6: {
//                     id: 7,
//                     name: "Brendan Eich",
//                     specialty: "JavaScript Development"
//                 },
//                 7: {
//                     id: 8,
//                     name: "Dennis Ritchie",
//                     specialty: "Systems Programming"
//                 },
//                 8: {
//                     id: 9,
//                     name: "Bjarne Stroustrup",
//                     specialty: "C++ Development"
//                 },
//                 9: {
//                     id: 10,
//                     name: "Tim Berners-Lee",
//                     specialty: "Web Technologies"
//                 }
//             };

//             const user = users[userId]; // true
//             if (user){
//                 resolve(user);
//             } else{
//                 reject(new Error(`User with ID ${userId} not found`));
//             }
//         }, 3000);
//     });
// }

// fetchUserData(9)
// .then(user => {
//     console.log("User found:", user);
//     return user.name;
// }).then(specialty => {
//     console.log("Specialty", specialty);
// }).catch(error => {
//     console.log("Error fetching user:", error.message);
// })



// **  Promise.all()
// function fetchUser(id){
//     console.log(`${new Date().toISOString()} Starting to fetch user ${id}`)
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(`${new Date().toISOString()} Finished fetching user ${id}`)
//             resolve({id: id, name: "Bola"});
//         }, 4000);
//     });
// };


// function fetchPosts(userId){
//     console.log(`${new Date().toISOString()} Starting to fetch user ${userId}`)
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(`${new Date().toISOString()} Finished fetching posts.`)
//             resolve({postId: 1, title: "My first post."});
//         }, 3000);
//     });
// };



// function fetchFriends(userId){
//     console.log(`${new Date().toISOString()} Starting to fetch friends....`)
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(`${new Date().toISOString()} Finished fetching friends.`)
//             resolve(["Ayo", "Taye", "Sola"]);
//         }, 500);
//     });
// };

// async function loadUserProfileWithAll(){
// This starts a hidden stopwatch in JavaScript.
// console.time("Total time with Promise.all");
// ! We wrap our code in try...catch block. Because we are dealing with network requests that could fail, this ensures that if anything goes wrong, our app doesn't crash entirely
// try {
// * This is built-in Javascript method takes an array of Prpmises and fires them all at the exact time. It waits until every single one is finished before moving to the next line.

// await : This pauses the loadUserProfileWithAll function until Promise.all is 100% finished.
//         const [user, posts, friends] = await Promise.all([
//             fetchUser(1),
//             fetchPosts(1),
//             fetchFriends(1)
//         ]);

//         console.log('\n---User Profile loaded Successfully ---')
//         console.log('User:', user)
//         console.log('Posts:', posts)
//         console.log('Friends:', friends);
//     } catch (error) {
//         console.log('n!! FAILED to load profile:', error.message);
//     }
//     console.timeEnd('Total time with Promise.all');
// }

// loadUserProfileWithAll();

const services = [
    { name: 'Database', url: 'db-cluster1' },
    { name: 'Cache', url: 'redis-main' },
    { name: 'Payment Gateway', url: 'pay-gate-1' },
    { name: 'Logging Service', url: 'log-stream-1' }
];


// * The Unpredictable Network Simulator

function healthCheck(serviceName, url) {
    console.log(`Pinging ${serviceName} (${url})...`);
    return new Promise((resolve, reject) => {

        // Real networks are unpredictable: This line calculates wait time between 500 and 2500 milliseconds.
        const delay = Math.floor(Math.floor() * 2000) + 500;

        // * It pretends they are doing network work.
        setTimeout(() => {
            if (Math.random() < 0.3) {
                reject(new Error(`${serviceName} is UNHEALTHY`));
            } else {
                resolve(`${serviceName} is healthy (latency: ${delay}ms)`);
            }
        }, delay)
    });
}


// ** Launching the checks

async function runHealthCheckReport() {
    console.log("Running health on all services...\n")

    const promises = services.map(service => healthCheck(service.name, service.url));
}


// const results = await Promise.allSettled(promises);

// console.log(`\n========= FINAL HEALTH REPORT ===========`)
// results.forEach((result, index) => {
//     const serviceName = services[index].name;
//     if(result.status === 'fulfilled'){
        
//     }
// })
// map is for looping over array, it loops through a list
// console.log(promises)

// const delay = Math.floor(Math.floor() * 2000) + 500;
// const delay = Math.floor();
// console.log(delay)

// * Error Handling in Async Code (try/catch)
// In Asynchronous JS  (using async/await). error don't happen immediately, so traditional error handling won't always catch them unless explicitly structured to do so. Wrapping your await calls in a try/catch block ensures instead of breaking your app.

// const fetchUserData = async () => {
//     throw new Error("Database connection failed!");
// };

// async function handleRequest() {
//     try {
//         console.log("Fetching user...");
//         const data = await fetchUserData();
//         console.log("Success:", data);
//         } catch (error) {
//         console.log("Caught and error:", error.message);
//     }
// }
// handleRequest();

// *** Streams: Readable, Writeable, Transform 
// There are three main types of streams you willuse in Node:
    // -> Readable: Streams you read from (e.g writing a file, sending an HTTP response)
    // -> Writeable: Streams you write data to(e.g., writing a file, sending an HTTP response)
    // -> Transfotm: A stream that modifies the data as it passes from readable to writeable (e.g, compressing a file, changing text format)

//     const fs = require('fs');
// const { Transform } = require('stream');
    
    // Readable: Read a file chunk by chunk
    // const readStream = fs.createReadStream('input.txt');

    // // Writeable: write to a new file chunk by chunk
    // const writeStream = fs.createWriteStream('output.txt');

    // const upperCaseTransform = new Transform({
    //     transform(chunk, encoding, callback){
    //         const upperChunk = chunk.toString().toUpperCase();
    //         callback(null, upperChunk);
    //     }
    // });

    // Take every chunk from the read stream and send it to the transform stream
    // readStream.pipe(upperCaseTransform).pipe(writeStream)

    // * Worker Threads Overview
// -> Worker: A class used to create a brand new background thread
// -> isMainThread: A boolean (true or false) that tells us where this code is currently running, it is running in the primary application (Main Thread), or in the background (Worker Thread)
// -> parentPort: A communication channel: The background worker uses this to send message back to the main Thread.
const {Worker, isMainThread, parentPort} = require('worker_threads');

if (isMainThread){
    console.log("Main: Starting a heavy background task...");

    const worker = new Worker(__filename);
}