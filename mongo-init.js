db = db.getSiblingDB('corpbank');

// Create collections explicitly
db.createCollection('users');
db.createCollection('clients');
db.createCollection('credit_requests');

// Indexes (Optional but good practice)
db.users.createIndex({ "username": 1 }, { unique: true });
db.users.createIndex({ "email": 1 }, { unique: true });

print("Database 'corpbank' initialized with collections: users, clients, credit_requests");
