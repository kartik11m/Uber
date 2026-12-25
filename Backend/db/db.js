const mongoose = require('mongoose');


async function connectToDb(){
    // MONGODB_URI is the standard deployment setting used by this project;
    // keep DB_CONNECT as a backward-compatible local alias.
    const connectionString = process.env.MONGODB_URI || process.env.DB_CONNECT;
    if (!connectionString) {
        throw new Error('DB_CONNECT is not set. Add the MongoDB connection URI to the backend environment.');
    }

    mongoose.connection.on('connected', () => console.log('Connected to DB'));
    mongoose.connection.on('error', (err) => console.error('MongoDB connection error:', err.message));

    try {
        await mongoose.connect(connectionString, { serverSelectionTimeoutMS: 10000 });
    } catch (err) {
        console.error('Could not connect to MongoDB. Check the Atlas cluster hostname, network access, and DB_CONNECT value.');
        throw err;
    }
}

module.exports = connectToDb;
