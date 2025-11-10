# Postman Testing Guide

## How to Import the Collection

1. **Open Postman** (download from [postman.com](https://www.postman.com/downloads/) if you don't have it)

2. **Import the collection:**
   - Click **Import** button (top left)
   - Click **Upload Files**
   - Select `FashionBattle_Postman_Collection.json` from your project folder
   - Click **Import**

3. **You'll see:** "FashionBattle Backend API" collection appear in the left sidebar with 3 requests under the "Auth" folder.

---

## Testing Flow (Step-by-Step)

### Step 1: Start Your Server

Make sure your backend is running:

```powershell
cd "C:\Users\priya\OneDrive\Desktop\project\FashionBattle Backend"
npm run dev
```

You should see: `Server listening on port 4000`

---

### Step 2: Test Signup (Create User)

1. In Postman, expand **FashionBattle Backend API** → **Auth**
2. Click **"Signup (Create User)"**
3. Check the **Body** tab — you'll see:
   ```json
   {
     "email": "test@example.com",
     "password": "Secret123!",
     "name": "Priyanshu"
   }
   ```
4. (Optional) Change the email/password/name if you want
5. Click **Send**

**Expected Response (201 Created):**
```json
{
  "message": "User created",
  "user": {
    "uid": "abc123xyz...",
    "email": "test@example.com",
    "name": "Priyanshu"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

✅ **The token is automatically saved** to the collection variable `authToken` (you'll use it in Step 4)

---

### Step 3: Test Login (Authenticate User)

1. Click **"Login (Authenticate User)"** in the Postman sidebar
2. Check the **Body** tab — you'll see:
   ```json
   {
     "email": "test@example.com",
     "password": "Secret123!"
   }
   ```
3. Make sure the email/password match what you used in signup
4. Click **Send**

**Expected Response (200 OK):**
```json
{
  "message": "Login successful",
  "user": {
    "uid": "abc123xyz...",
    "email": "test@example.com",
    "profile": {
      "email": "test@example.com",
      "name": "Priyanshu",
      "createdAt": { "_seconds": 1699632000, "_nanoseconds": 0 }
    }
  },
  "firebaseIdToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjRkN...",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

✅ **The token is automatically saved/updated** in `authToken` variable

---

### Step 4: Test Get Profile (Protected Route)

1. Click **"Get Profile (Protected)"** in the Postman sidebar
2. Check the **Headers** tab — you'll see:
   - Key: `Authorization`
   - Value: `Bearer {{authToken}}` (this uses the token saved from signup/login)
3. Click **Send**

**Expected Response (200 OK):**
```json
{
  "uid": "abc123xyz...",
  "profile": {
    "email": "test@example.com",
    "name": "Priyanshu",
    "createdAt": { "_seconds": 1699632000, "_nanoseconds": 0 }
  }
}
```

✅ **Profile fetched successfully!**

---

## Troubleshooting

### Error: "Could not get response" or "ECONNREFUSED"
- Make sure your server is running (`npm run dev`)
- Check that the server is listening on port 4000
- Verify `baseUrl` collection variable is set to `http://localhost:4000`

### Error: "Authorization header missing or malformed" (403)
- Make sure you ran **Signup** or **Login** first to get a token
- Check that the `authToken` collection variable is set (click the collection → Variables tab)
- Manually copy the token from signup/login response and paste into the Authorization header

### Error: "Invalid or expired token" (403)
- Token might have expired (default: 7 days)
- Run **Login** again to get a fresh token

### Error: "email and password are required" (400)
- Check the request body has valid JSON
- Make sure Content-Type header is `application/json`

### Error: "User not found" (404)
- Run **Signup** first to create the user
- Check Firebase Console → Authentication → Users to verify user exists

---

## Collection Variables (How Auto-Save Works)

The collection has two variables:
1. **baseUrl** = `http://localhost:4000` (change this if your port is different)
2. **authToken** = automatically saved from signup/login responses

To view/edit variables:
1. Click the **FashionBattle Backend API** collection name
2. Click the **Variables** tab
3. You'll see both variables and can edit them if needed

---

## Tips

### Change the Base URL (for deployed backend)
If you deploy to Render/Railway/Firebase Functions later:
1. Click the collection name → Variables tab
2. Change `baseUrl` from `http://localhost:4000` to your deployed URL (e.g., `https://your-app.onrender.com`)
3. Save

### Test with Different Users
Just change the email in the Signup request body:
```json
{
  "email": "user2@example.com",
  "password": "AnotherPassword123!",
  "name": "Another User"
}
```

### View Console Logs
Click the **Console** button (bottom left in Postman) to see the auto-save script logs: `Token saved: eyJhbGc...`

---

## Alternative: Thunder Client (VS Code Extension)

If you prefer testing directly in VS Code:

1. Install **Thunder Client** extension in VS Code
2. Import the same `FashionBattle_Postman_Collection.json` file:
   - Click Thunder Client icon in sidebar
   - Click **Collections**
   - Click **Menu (⋮)** → **Import**
   - Select the JSON file
3. Use the same way as Postman (the collection works in both!)

---

**You're ready to test! 🚀**

Start with **Signup** → **Login** → **Profile** in that order.
