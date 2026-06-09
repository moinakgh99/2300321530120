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
        borderRadius: 4,
        boxShadow: 4,
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 10,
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

          <Typography variant="body2" color="text.secondary">
            🕒 {notification.Timestamp}
          </Typography>
        </Stack>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
          }}
        >
          {notification.Message}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
