const http = require("http");

let usernames = [];

const server = http.createServer((req, res) => {

    // Username submit
    if (req.method === "POST" && req.url === "/username") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const username =
                new URLSearchParams(body).get("username");

            if (username) {
                usernames.push(username);
                console.log("New username:", username);
            }

            res.writeHead(302, {
                Location: "/"
            });

            res.end();
        });

        return;
    }

    // Website
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Username Website</title>
            <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>

        <body>

            <h1>Enter Your Username</h1>

            <form method="POST" action="/username">

                <input
                    type="text"
                    name="username"
                    placeholder="Enter username"
                    required
                >

                <button type="submit">
                    Submit
                </button>

            </form>

            <h2>Submitted Usernames</h2>

            ${usernames.map(user => `<p>${user}</p>`).join("")}

        </body>
        </html>
    `);
});

// Server start
server.listen(3000, "0.0.0.0", () => {
    console.log("Server running on port 3000");
});