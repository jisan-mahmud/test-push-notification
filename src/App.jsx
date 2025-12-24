import { useEffect, useState } from "react";
import { messaging, getToken, onMessage } from "./firebase";

export default function App() {
  const [token, setToken] = useState("");

  useEffect(() => {
    // Request notification permission
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        getToken(messaging, {
          vapidKey: "BGjqWcR-M92UQlQmd2e7fZcwyRc6lpsJv3u62-S8wL1WaCBkLBJV6rKWOji3W0axQWYMqcEcIiJmZd63BFIq9sY",
        }).then((currentToken) => {
          if (currentToken) {
            console.log("FCM Token:", currentToken);
            setToken(currentToken);

            // SEND TOKEN TO BACKEND
            fetch("http://localhost:8000/api/v1/notifications/device-register/", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzcxNjUxODI2LCJpYXQiOjE3NjY0Njc4MjcsImp0aSI6IjU0YWQ3NzY1YzcxYTRiYjM5NzA0MWE5ZDc3NGI3NWYyIiwidXNlcl9pZCI6IjJkNWY3YWExLWJjYWEtNDExOS1hNDU4LTBhNjdjMjUzYjkzYyJ9.OuJbcuuHo6vx0NED7ggqUbDKs9vJvLWv2RR-xfAL7p4",
              },
              body: JSON.stringify({ fcm_token: currentToken }),
            });
          }
        });
      }
    });

    // Foreground notifications
    onMessage(messaging, (payload) => {
      alert(payload.notification.title);
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h3>Your FCM Token</h3>
      <textarea
        value={token}
        readOnly
        rows={5}
        style={{ width: "100%" }}
      />
    </div>
  );
}
