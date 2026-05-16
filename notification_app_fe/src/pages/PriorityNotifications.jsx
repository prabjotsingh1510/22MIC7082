import { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";

const PriorityNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/notifications"
      );

      let data = [];

      if (Array.isArray(response.data)) {
        data = response.data;
      } else if (response.data.notifications) {
        data = response.data.notifications;
      }

      const filtered = data.filter(
        (item) => item.Type === "Placement"
      );

      setNotifications(filtered);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h3" gutterBottom>
        Priority Notifications
      </Typography>

      {loading ? (
        <CircularProgress />
      ) : notifications.length === 0 ? (
        <Typography>No notifications found</Typography>
      ) : (
        notifications.map((item, index) => (
          <NotificationCard
            key={index}
            item={item}
          />
        ))
      )}
    </Container>
  );
};

export default PriorityNotifications;