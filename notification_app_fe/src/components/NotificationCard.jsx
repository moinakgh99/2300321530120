import { Card, CardContent, Typography, Chip, Stack } from "@mui/material";

function NotificationCard({ notification }) {
  const getColor = () => {
    if (notification.Type === "Placement") return "success";
    if (notification.Type === "Result") return "primary";
    return "warning";
  };

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: 4,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: 8,
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Chip label={notification.Type} color={getColor()} />

          <Typography variant="caption" color="text.secondary">
            {notification.Timestamp}
          </Typography>
        </Stack>

        <Typography variant="h6" fontWeight="bold">
          {notification.Message}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
