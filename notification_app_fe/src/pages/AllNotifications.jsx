import { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";

const AllNotifications = () => {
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

      console.log(response.data);

      if (Array.isArray(response.data)) {
        setNotifications(response.data);
      } else if (response.data.notifications) {
        setNotifications(response.data.notifications);
      } else {
        setNotifications([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h3" gutterBottom>
        All Notifications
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

export default AllNotifications;