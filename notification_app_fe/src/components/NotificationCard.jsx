import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

const NotificationCard = ({ item }) => {
  return (
    <Card
      sx={{
        mb: 3,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Notification
        </Typography>

        <Typography variant="body1">
          <strong>Type:</strong> {item.Type}
        </Typography>

        <Typography variant="body1">
          <strong>Message:</strong> {item.Message}
        </Typography>

        <Typography variant="body2">
          <strong>Timestamp:</strong> {item.Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;