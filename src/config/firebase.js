const admin = require('firebase-admin');

// Allow skipping Firebase initialization for local smoke tests by setting
// SKIP_FIREBASE_INIT=true. When skipped, the module returns a minimal mock
// object so the rest of the app can boot without credentials.
function initFirebase() {
  if (process.env.SKIP_FIREBASE_INIT === 'true') {
    console.warn('SKIP_FIREBASE_INIT=true — Firebase initialization skipped (mock objects in use)');
    const mockAdmin = {
      apps: [],
      auth: () => ({
        createUser: async () => { throw new Error('Firebase admin disabled (mock)'); },
      }),
      firestore: () => ({
        collection: () => ({
          doc: () => ({
            set: async () => { /* noop */ },
            get: async () => ({ exists: false }),
          })
        }),
      }),
      credential: {
        cert: () => ({}),
      }
    };
    return mockAdmin;
  }

  if (admin.apps && admin.apps.length) return admin;

  const path = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  if (json) {
    const serviceAccount = JSON.parse(json);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  } else if (path) {
    const fs = require('fs');
    const absolutePath = require('path').resolve(process.cwd(), path);
    const serviceAccount = JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  } else {
    throw new Error('Firebase service account not provided. Set FIREBASE_SERVICE_ACCOUNT_PATH or FIREBASE_SERVICE_ACCOUNT_JSON');
  }

  return admin;
}

const firebaseAdmin = initFirebase();
const db = (firebaseAdmin && typeof firebaseAdmin.firestore === 'function') ? firebaseAdmin.firestore() : null;

module.exports = { admin: firebaseAdmin, db };
