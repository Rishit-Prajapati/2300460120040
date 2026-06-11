import { useEffect, useState } from "react";
import { getNotifications } from "../api/notificationApi";

function NotificationsPage() {
  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();

      setNotifications(
        data.notifications || []
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Notifications</h2>

      {notifications.map((item) => (
        <div
          key={item.ID}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px"
          }}
        >
          <h4>{item.Type}</h4>

          <p>{item.Message}</p>

          <small>
            {item.Timestamp}
          </small>
        </div>
      ))}
    </div>
  );
}

export default NotificationsPage;