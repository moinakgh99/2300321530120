import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/notificationService";
import { getTopNotifications } from "../utils/priorityHelper";
import NotificationCard from "../components/NotificationCard";

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchNotifications();

    setNotifications(getTopNotifications(data));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Priority Notifications</h1>

      {notifications.map((item) => (
        <NotificationCard key={item.ID} notification={item} />
      ))}
    </div>
  );
}

export default PriorityNotifications;
