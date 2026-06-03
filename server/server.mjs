// import http from 'node:http';

// const server = http.createServer((req, res) => {
    // Telling the browser the type of response it should expect.
//     res.writeHead(200, {'content-type' : 'text/plain'});
//     res.end('Backend Engineering is interesting...');
// });

// server.listen(4887, () => {
//     console.log(`Server running at http://localhost:4887`);
// });

// * Going Deeper -- Manual Routing and body Parsing
// This is where it gets painful. Frameworks handle this automatically; here we have to do it manually.

// We will add:
// (1). Routing: Parsing the URL to handle /users vs /users/:id
// (2). Body Parsing: Reading the request stream for POST data (JSON or Form Data).
// (3). Response Handling: Sending JSON responses and status codes.

import http from 'node:http';
import { exit } from 'node:process';

// In-memory "database"

const users = [
    {id: 1, name: "Deewhy"},
    {id: 2, name: "Astro"},
    { id: 3, name: "Nova" },
    { id: 4, name: "Orion" },
    { id: 5, name: "Luna" },
    { id: 6, name: "Zara" },
    { id: 7, name: "Kai" },
    { id: 8, name: "Milo" },
    { id: 9, name: "Ivy" },
    { id: 10, name: "Leo" },
    { id: 11, name: "Aria" },
    { id: 12, name: "Nina" }
];

const server = http.createServer(async (req, res) => {
   const baseUrl= `http://${req.headers.host}`;
//    Built in JS feature
// *req.url usually only gives you the end of the web address (like /about?theme=dark)
//  ! Bt combining it with baseUrl, the URL object automatically slices the web address into its components parts (protocol, domain, path, query parameters)
   const parseUrl = new URL(req.url, baseUrl);
//    If a user visits http://mywebsite.com/api/users?sort=ascending, the pathname is simply /api/user. It stips away the ?sort=ascending (the query string) so you can cleanly check which page the user wants using of/else statements or switch cases.
   const pathname = parseUrl.pathname;
   const method = req.method;

//    -- ROUTING LOGIC (Painful part 1: Manual splitting) ---
    // * if a user visits /users/q, this method chops the string at every slash. It creates an array : ['', 'users', '1']. Notice the empty string at the begininig? That happens because there is nothing before the first slash.
    const parts = pathname.split('/').filter(Boolean); // ['users, '1']

    if(pathname === '/'){   
        // Root Route
        res.writeHead(200, {'content-type' : 'text/html'});
        res.end('<h1> Home Page </h1>');
        return;
    }
    if(pathname === '/api/users' && method === 'GET'){   
        // Get all users
        res.writeHead(200, {'content-type' : 'application/json'});
        res.end(JSON.stringify(users));
        // The exit
        // You are forcing the function to exit immediately.
        return;
    }

    // Get single user: /api/users/1 -> ['api', 'user', '1']
    if(parts[0] === 'api' && parts[1] === 'users' && parts.length === 3 && method === 'GET') {   
       const userId = parseInt(parts[2], 10);
       const user = users.find(u => u.id === userId);
       if (user){
        res.writeHead(200, { 'content-type': 'application/json'});
        res.end(JSON.stringify(user));
       }
       else {
        res.writeHead(404, {'contrent-type': 'application/json'});
        res.end(JSON.stringify({error: "You never add this person for DB ooo"}));
       }
        return;
    }


    // 
     if(pathname === '/api/users' && method === 'POST') {   
        try {
            // * The server pauses here. it calls our helper function and waits for the promise to finish collecting all the chunks and parsinf the JSON.
            const body = await parseRequestBody(req);

            if(!body.name){
                res.writeHead(400);
                res.end(JSON.stringify({error: "Name is required."}));
                return;
            }
            // ! To create new usere
            const newUser = {
                id:users.length + 1,
                name: body.name
            }
            users.push(newUser);
            res.writeHead(201, {'content-type': 'application/json'});
            res.end(JSON.stringify(newUser));
        } catch (error) {
            res.writeHead(400, {'content-type' : 'application/json'});
            res.end(JSON.stringify({error: 'Invalid JSON'}));
        }
        return;
    }

    // 404 fallback
    res.writeHead(400, {'content-type' : 'application/json'});
    res.end(JSON.stringify({error: 'Route not found'}));

});


    // Helper function: Parse Request  Request Body (THE HARD WAY)
    function parseRequestBody(req){
        // The work of promise is to handle tasks that take time to finish without freezing up your entire application while it waits.
        return new Promise((resolve, reject) => {
            let body = '';

            // -> The chunk arrives as raw binary data (a Buffer)
            // -> We use toString() to convert raw computer data into readable text.
            req.on('data', chunk => {
                // body = body + chunk.toString();
                body += chunk.toString();
            });
            
            // Eventually, the network says, "That there's no more data". This triggers the end event. Now our body variable contains the complete text the user sent. But text isn't very useful in JavaScript; we wan to object.
            req.on('end', () => {
                try{
                    // We use JSON.parse(body) to convertthat raw text into a usable JavaScript object. So if the user sent bad, broken text that isn't ral JSON, the catch block cathes th error and rejecs the promise.
                    resolve(JSON.parse(body) || "{}");
                }catch (error) {
                    reject(error);

                }
            });
        })
    }


server.listen(4887, () => {
    console.log(`Server running at http://localhost:4887`);
});

