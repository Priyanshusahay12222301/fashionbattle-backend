const axios = require('axios');
const jwt = require('jsonwebtoken');
const { admin, db } = require('../config/firebase');

const FIREBASE_API_KEY = process.env.FIREBASE_API_KEY;
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

if (!FIREBASE_API_KEY) {
  console.warn('Warning: FIREBASE_API_KEY is not set. /login will fail without it.');
}

async function signup(req, res) {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) return res.status(400).json({ message: 'email, password and name are required' });

    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name
    });

    const uid = userRecord.uid;

    await db.collection('users').doc(uid).set({
      email,
      name,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    const token = jwt.sign({ uid, email }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(201).json({
      message: 'User created',
      user: { uid, email, name },
      token
    });
  } catch (err) {
    console.error('signup error', err);
    return res.status(400).json({ message: err.message || 'Signup failed' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email and password are required' });

    if (!FIREBASE_API_KEY) return res.status(500).json({ message: 'Server not configured for login: FIREBASE_API_KEY missing' });

    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`;
    const resp = await axios.post(url, {
      email,
      password,
      returnSecureToken: true
    });

    const { localId: uid, idToken } = resp.data;

    const doc = await db.collection('users').doc(uid).get();
    const profile = doc.exists ? doc.data() : null;

    const token = jwt.sign({ uid, email }, JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      message: 'Login successful',
      user: { uid, email, profile },
      firebaseIdToken: idToken,
      token
    });
  } catch (err) {
    console.error('login error', err?.response?.data || err.message);
    const msg = err?.response?.data?.error?.message || err.message || 'Login failed';
    return res.status(400).json({ message: msg });
  }
}

async function profile(req, res) {
  try {
    const { uid } = req.user;
    const doc = await db.collection('users').doc(uid).get();
    if (!doc.exists) return res.status(404).json({ message: 'User not found' });
    const profile = doc.data();
    return res.json({ uid, profile });
  } catch (err) {
    console.error('profile error', err);
    return res.status(500).json({ message: 'Failed to fetch profile' });
  }
}

module.exports = { signup, login, profile };
