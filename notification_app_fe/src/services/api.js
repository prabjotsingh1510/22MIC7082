import axios from "axios";

const API = axios.create({
  baseURL: "http://4.224.186.213/evaluation-service",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TOKEN}`,
  },
});

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  const response = await API.get("/notifications", {
    params: {
      page,
      limit,
      notification_type: type || undefined,
    },
  });

  return response.data.notifications;
};