


 // ........ Day 1........ //

/// chalo aj btaty hen k kia kia  , kia hy
// aj hi mny node js ka project kia hy
// initial steps saary follow kiye hen jin mn aajata hy .
// -> node js setup
// -> creating project
// -> express instal krna
// ->  Folder Structure
// -> index.js, routes.js, controller.js
//  ->Users ko in-memory array me store karne ka logic banaya (users.push())
// -> Postman se POST request karke users add kiye
// ->  Browser me GET request /users se list show karna test kiya
 

//...........Day 2..................//
//1   ---- 1️⃣ In-Memory Array → Database-----

//MongoDB install / Atlas setup
//mongoose install: npm install mongoose
//User schema create karna (models/User.js)
//Routes me DB operations replace karna: users.push() → User.create(), User.find()

// ---------2️⃣ Separate Controllers

//Abhi hm logic routes me directly likh rahe hen.
//Next step: controller pattern use karna:
// routes/userRoutes.js → call controller functions
// controllers/userController.js → handle logic
// Benefits: code clean, maintainable, scalable

//------ 3️⃣ Middleware-----

//Next step: middleware add karna
// Examples:
//Body parsing (app.use(express.json())) → already done
//Logging middleware (console log every request)
//Error handling middleware(catch all errors and send response)

//----------4️⃣ Validation-----

// POST request me validate data:

// Name and email required

// Email format check

// Unique email check

// Example:

// if (!name || !email) {
//   return res.status(400).json({ error: 'Name and email required' });
// }

// ------------ 5️⃣ Authentication (Optional Advanced)-----

// Abhi users without login add ho rahe hain.

// Next step (real-world project) → JWT auth / Firebase auth

// Flow:

// User login/sign-up

// Backend generate JWT token

// Protect routes (GET /users) → only logged-in users can access

// ---------------6️⃣ Project Testing-----------

// Postman me sab routes test karna:

// GET → list users

// POST → add users

// Invalid POST → error handling

// Browser me GET → check response

// ------------------ 7️⃣ Optional Enhancements------------

// Pagination: GET /users?limit=10&page=1

// Search: GET /users?name=Rimsha

// Environment variables: .env file (PORT, DB_URI)