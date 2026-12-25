const http = require('http');
const app = require('./app');
const databaseReady = app.databaseReady;
const port = process.env.PORT || 3000;
const {initializeSocket} = require('./socket');

const server = http.createServer(app);

initializeSocket(server);

databaseReady
    .then(() => {
        server.once('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.error(`Server startup aborted: port ${port} is already in use.`);
            } else {
                console.error('Server could not start:', err.message);
            }
            process.exitCode = 1;
        });

        server.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    })
    .catch((err) => {
        console.error('Server startup aborted:', err.message);
        process.exitCode = 1;
        server.close();
    });
