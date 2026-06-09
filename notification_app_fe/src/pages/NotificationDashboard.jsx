import NotificationCard from "../components/NotificationCard";
import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/notificationService";

import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { Typography } from "@mui/material";

function NotificationDashboard() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("");

  const loadNotifications = async () => {
    const data = await fetchNotifications();

    console.log("Notifications Received:", data);

    setNotifications(data);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const filteredNotifications = filter
    ? notifications.filter((item) => item.Type === filter)
    : notifications;

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#1976d2",
          marginBottom: "20px",
        }}
      >
        Campus Notification Portal
      </h1>
      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "30px",
        }}
      >
        Stay updated with placements, results and campus events
      </p>

      <Typography
        variant="h6"
        sx={{
          mb: 3,
          fontWeight: "bold",
          color: "#333",
        }}
      >
        📢 Total Notifications: {filteredNotifications.length}
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Filter Notifications</InputLabel>

        <Select
          value={filter}
          label="Filter Notifications"
          onChange={(e) => setFilter(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>

          <MenuItem value="Placement">Placement</MenuItem>

          <MenuItem value="Result">Result</MenuItem>

          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </FormControl>

      {filteredNotifications.map((item) => (
        <NotificationCard key={item.ID} notification={item} />
      ))}
    </div>
  );
}

export default NotificationDashboard;
