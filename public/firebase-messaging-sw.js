importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAbtKP2CkEYjIlxtGsVlQcm2FgXThZAXck",
  authDomain: "piku-gen.firebaseapp.com",
  databaseURL: "https://piku-gen-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "piku-gen",
  messagingSenderId: "656504383768",
  appId: "1:656504383768:web:d53f36397e13044401966d",
});


const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification.title,
    { body: payload.notification.body }
  );
});
