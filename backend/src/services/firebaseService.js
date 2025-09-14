const admin = require('firebase-admin');
const { firebaseConfig } = require('../config');

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: firebaseConfig.projectId,
    clientEmail: firebaseConfig.clientEmail,
    privateKey: firebaseConfig.privateKey,
  }),
});

module.exports = admin;
