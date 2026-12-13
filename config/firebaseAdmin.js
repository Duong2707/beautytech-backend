const admin = require('firebase-admin');
const path = require('path');

// Sử dụng path.join để tự động tìm đúng thư mục config trên mọi hệ điều hành
const serviceAccount = require(path.join(__dirname, 'serviceAccountKey.json'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;