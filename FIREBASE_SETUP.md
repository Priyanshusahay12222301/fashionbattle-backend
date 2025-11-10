# Firebase Setup Guide for FashionBattle Backend

This guide walks you through setting up Firebase Authentication and Firestore for the FashionBattle backend. Follow each step carefully.

---

## Prerequisites

- Google account
- Node.js installed (v14 or higher)

---

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `FashionBattle` (or any name you prefer)
4. Click **Continue**
5. (Optional) Disable Google Analytics if you don't need it, then click **Continue**
6. Wait for project creation, then click **Continue**

---

## Step 2: Enable Email/Password Authentication

1. In your Firebase project dashboard, click **"Authentication"** in the left sidebar
2. Click **"Get started"** button
3. Go to the **"Sign-in method"** tab
4. Find **"Email/Password"** in the list
5. Click on it, then toggle **"Enable"** to ON
6. Click **Save**

✅ Email/Password authentication is now enabled.

---

## Step 3: Create Firestore Database

1. Click **"Firestore Database"** in the left sidebar
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development; change to production mode later)
   - Test mode rules allow read/write access for 30 days
4. Select a Cloud Firestore location (choose the region closest to you or your users, e.g., `us-central`, `asia-south1`, etc.)
5. Click **Enable**

✅ Firestore Database is now created.

---

## Step 4: Get Your Web API Key

1. Click the **gear icon (⚙️)** next to "Project Overview" in the left sidebar
2. Click **"Project settings"**
3. Scroll down to the **"Your apps"** section
4. If you don't have a web app registered yet:
   - Click the **"Web"** icon (`</>`)
   - Enter app nickname: `FashionBattle Web`
   - Click **Register app**
   - Click **Continue to console**
5. In **"Project settings"** → **"General"** tab, scroll down to find **"Web API Key"**
6. Copy the **Web API Key** value (looks like: `AIzaSyA...`)

✅ Save this key — you'll add it to `.env` as `FIREBASE_API_KEY`

---

## Step 5: Generate Service Account Key (for Backend)

1. Still in **Project settings**, click the **"Service accounts"** tab at the top
2. Click **"Generate new private key"** button
3. A dialog appears warning you to keep the key secure — click **"Generate key"**
4. A JSON file will download to your computer (e.g., `fashionbattle-a1b2c3-firebase-adminsdk-xyz12.json`)

✅ Save this file securely. **DO NOT commit it to Git or share it publicly.**

---

## Step 6: Add Service Account Key to Your Project

**Option A (Recommended for Local Development):**

1. Copy the downloaded JSON file to your project root:
   ```
   C:\Users\priya\OneDrive\Desktop\project\FashionBattle Backend\serviceAccountKey.json
   ```

2. Make sure `.gitignore` already contains this line (it does):
   ```
   serviceAccountKey.json
   ```

**Option B (For CI/CD or Cloud Deployment):**

1. Open the downloaded JSON file in a text editor
2. Copy the entire JSON content
3. You'll paste it into the `FIREBASE_SERVICE_ACCOUNT_JSON` environment variable (see Step 7)

---

## Step 7: Configure Environment Variables

1. In your project root, copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```

2. Open `.env` in a text editor (VS Code, Notepad, etc.)

3. Fill in the values:

   ```env
   # Option A: Use the service account file path (recommended)
   FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
   
   # Option B: Or paste the full JSON content here (escape newlines or use single line)
   # FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account","project_id":"..."}
   
   # Web API Key from Step 4
   FIREBASE_API_KEY=AIzaSyA...your_actual_key_here
   
   # Server JWT secret (choose a strong random string)
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   
   # Server port
   PORT=4000
   ```

4. Save the `.env` file

✅ Your environment is now configured.

---

## Step 8: Install Dependencies and Run Server

1. Open PowerShell in your project root:
   ```powershell
   cd "C:\Users\priya\OneDrive\Desktop\project\FashionBattle Backend"
   ```

2. Install dependencies (if not done already):
   ```powershell
   npm install
   ```

3. Start the server:
   ```powershell
   npm run dev
   ```

4. You should see:
   ```
   Server listening on port 4000
   ```

✅ Your backend is running!

---

## Step 9: Test the Endpoints

### Using PowerShell (Invoke-RestMethod)

**1. Signup (create a new user):**
```powershell
$body = @{
    email = "test@example.com"
    password = "Secret123!"
    name = "Priyanshu"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri http://localhost:4000/api/auth/signup -ContentType 'application/json' -Body $body
```

**Expected Response:**
```json
{
  "message": "User created",
  "user": {
    "uid": "abc123...",
    "email": "test@example.com",
    "name": "Priyanshu"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**2. Login (authenticate existing user):**
```powershell
$body = @{
    email = "test@example.com"
    password = "Secret123!"
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Post -Uri http://localhost:4000/api/auth/login -ContentType 'application/json' -Body $body
$response
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "user": {
    "uid": "abc123...",
    "email": "test@example.com",
    "profile": { "email": "...", "name": "...", "createdAt": "..." }
  },
  "firebaseIdToken": "eyJhbGc...",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**3. Get Profile (protected route):**
```powershell
# Use the token from signup or login response
$token = "paste_your_token_here"
$headers = @{ Authorization = "Bearer $token" }

Invoke-RestMethod -Method Get -Uri http://localhost:4000/api/auth/profile -Headers $headers
```

**Expected Response:**
```json
{
  "uid": "abc123...",
  "profile": {
    "email": "test@example.com",
    "name": "Priyanshu",
    "createdAt": { "_seconds": 1699632000, "_nanoseconds": 0 }
  }
}
```

### Using Postman or Thunder Client

**1. POST** `http://localhost:4000/api/auth/signup`
   - **Headers:** `Content-Type: application/json`
   - **Body (raw JSON):**
     ```json
     {
       "email": "test@example.com",
       "password": "Secret123!",
       "name": "Priyanshu"
     }
     ```

**2. POST** `http://localhost:4000/api/auth/login`
   - **Headers:** `Content-Type: application/json`
   - **Body (raw JSON):**
     ```json
     {
       "email": "test@example.com",
       "password": "Secret123!"
     }
     ```
   - **Copy the `token` from the response**

**3. GET** `http://localhost:4000/api/auth/profile`
   - **Headers:**
     - `Content-Type: application/json`
     - `Authorization: Bearer <paste_token_here>`

---

## Step 10: Verify in Firebase Console

1. Go back to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click **"Authentication"** → **"Users"** tab
   - You should see the user you created with signup
4. Click **"Firestore Database"**
   - Navigate to the `users` collection
   - You should see a document with the user's UID containing email, name, and createdAt

✅ Everything is working correctly!

---

## Troubleshooting

### Error: "Firebase service account not provided"
- Make sure `.env` file exists and has `FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json`
- Verify the `serviceAccountKey.json` file is in the project root

### Error: "FIREBASE_API_KEY missing" during login
- Add the Web API Key to `.env` as `FIREBASE_API_KEY=AIza...`

### Error: "INVALID_PASSWORD" or "EMAIL_NOT_FOUND"
- Check that you're using the correct email/password
- Verify Email/Password authentication is enabled in Firebase Console

### Error: "Permission denied" when accessing Firestore
- Make sure Firestore is in **test mode** (or configure proper security rules)
- Check that the service account has Firestore permissions

### Port already in use
- Change `PORT=4000` in `.env` to another port (e.g., `PORT=5000`)

---

## Security Best Practices (Before Production)

1. **Never commit `.env` or `serviceAccountKey.json` to Git**
   - Already in `.gitignore` — verify before pushing

2. **Change Firestore rules to production mode:**
   - Go to Firestore → Rules
   - Replace with:
     ```
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /users/{userId} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
       }
     }
     ```

3. **Use strong JWT_SECRET in production**
   - Generate a random secret: `openssl rand -base64 32` (on Linux/Mac) or use an online generator

4. **Enable Firebase App Check** (optional, for production)
   - Protects against abuse and bot traffic

5. **Consider rate limiting** on your Express routes
   - Use `express-rate-limit` package

---

## Next Steps

- ✅ Firebase is set up and working
- ✅ Backend is running with authentication
- 🔜 Add input validation (e.g., using `express-validator`)
- 🔜 Add unit tests
- 🔜 Deploy to Render, Railway, or Firebase Functions
- 🔜 Build frontend (React/Next.js) to consume these APIs

---

## Quick Reference

| What | Where to Find |
|------|---------------|
| Web API Key | Firebase Console → Project Settings → General → Web API Key |
| Service Account JSON | Firebase Console → Project Settings → Service Accounts → Generate new private key |
| Enable Auth | Firebase Console → Authentication → Sign-in method → Email/Password |
| Firestore | Firebase Console → Firestore Database |
| View Users | Firebase Console → Authentication → Users |

---

**You're all set! 🚀**
