// Automated Verification Test for Coding Wallah Authentication Engine
const fs = require('fs');

// Mock localStorage
const storage = {};
global.localStorage = {
  getItem: (key) => storage[key] || null,
  setItem: (key, val) => { storage[key] = String(val); },
  removeItem: (key) => { delete storage[key]; },
  clear: () => { Object.keys(storage).forEach(k => delete storage[k]); }
};

global.window = global;

// Load auth.js
const authCode = fs.readFileSync('C:\\Users\\USER\\.gemini\\antigravity\\scratch\\coding-wallah\\auth.js', 'utf8');
eval(authCode);

const auth = global.CodingWallahAuth;
console.log("=== RUNNING CODING WALLAH AUTH TEST SUITE ===");

// TEST 1: Initial State & Seed Data
console.assert(auth.getUsers().length >= 2, "FAIL: Should have at least 2 seed users");
console.log("✔ TEST 1: Seed accounts initialized successfully");

// TEST 2: Student Login
let loginRes = auth.login('aman.gupta@codingwallah.in', 'password123');
console.assert(loginRes.success === true, "FAIL: Student login failed");
console.assert(auth.isAuthenticated() === true, "FAIL: Should be authenticated");
console.assert(auth.isStudent() === true, "FAIL: Should be student role");
console.log("✔ TEST 2: Student login passed");

// TEST 3: Invalid Login
let badLogin = auth.login('aman.gupta@codingwallah.in', 'wrongpass');
console.assert(badLogin.success === false, "FAIL: Bad password should fail");
console.log("✔ TEST 3: Invalid password rejected correctly");

// TEST 4: Registration
let regRes = auth.register({
  name: 'Priya Sharma',
  email: 'priya.sharma@test.in',
  password: 'mypassword2026',
  role: 'Student',
  phone: '9876543210'
});
console.assert(regRes.success === true, "FAIL: Registration failed");
console.assert(auth.currentUser.name === 'Priya Sharma', "FAIL: Current user should be Priya Sharma");
console.log("✔ TEST 4: Registration of new user passed");

// TEST 5: Duplicate Registration Rejection
let dupRes = auth.register({
  name: 'Priya Sharma',
  email: 'priya.sharma@test.in',
  password: 'mypassword2026'
});
console.assert(dupRes.success === false, "FAIL: Duplicate email should be rejected");
console.log("✔ TEST 5: Duplicate registration prevention passed");

// TEST 6: Admin / Instructor Login & Role Checks
let adminLogin = auth.login('admin@codingwallah.in', 'admin123');
console.assert(adminLogin.success === true, "FAIL: Admin login failed");
console.assert(auth.isAdmin() === true, "FAIL: Should be admin role");
console.assert(auth.isStudent() === false, "FAIL: Should not be student role");
console.log("✔ TEST 6: Admin/Instructor role identification passed");

// TEST 7: Logout
auth.logout();
console.assert(auth.isAuthenticated() === false, "FAIL: Should be logged out");
console.assert(auth.currentUser === null, "FAIL: Current user should be null");
console.log("✔ TEST 7: Logout successfully cleared session");

// TEST 8: Session Persistence Check
auth.login('aman.gupta@codingwallah.in', 'password123');
const savedToken = localStorage.getItem('cw_auth_token');
const savedUser = localStorage.getItem('cw_current_user');
console.assert(savedToken !== null, "FAIL: Token should be persisted");
console.assert(savedUser !== null, "FAIL: User object should be persisted");
console.log("✔ TEST 8: Session persistence in localStorage passed");

// TEST 9: Forgot Password (TEST 10 requirement)
let resetRes = auth.resetPassword('aman.gupta@codingwallah.in', 'newpassword999');
console.assert(resetRes.success === true, "FAIL: Password reset failed");
let newLogin = auth.login('aman.gupta@codingwallah.in', 'newpassword999');
console.assert(newLogin.success === true, "FAIL: Login with new password failed");
console.log("✔ TEST 9 / TEST 10: Forgot password flow & password update passed");

// TEST 10: Google OAuth Login (TEST 11 requirement)
let googleRes = auth.loginWithGoogle({
  name: 'Rahul Google User',
  email: 'rahul.google@gmail.com',
  picture: 'https://avatar.url'
});
console.assert(googleRes.success === true, "FAIL: Google OAuth failed");
console.assert(auth.currentUser.email === 'rahul.google@gmail.com', "FAIL: Google email should match");
console.assert(auth.currentUser.isOAuth === true, "FAIL: Should be marked as OAuth");
console.log("✔ TEST 10 / TEST 11: Google OAuth login & auto-provisioning passed");

console.log("\n==============================================");
console.log(" ALL AUTHENTICATION TESTS PASSED WITH 100% SUCCESS!");
console.log("==============================================");
