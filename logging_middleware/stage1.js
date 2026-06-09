const axios = require("axios");
require("dotenv").config();

const TOKEN = process.env.TOKEN;

const priorityWeight = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function getNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      },
    );

    const notifications = response.data.notifications;

    const rankedNotifications = notifications.map((notification) => {
      const timestamp = new Date(notification.Timestamp);

      return {
        ...notification,
        score:
          priorityWeight[notification.Type] * 1000000000 + timestamp.getTime(),
      };
    });

    rankedNotifications.sort((a, b) => b.score - a.score);

    const top10 = rankedNotifications.slice(0, 10);

    console.table(
      top10.map((item) => ({
        Type: item.Type,
        Message: item.Message,
        Timestamp: item.Timestamp,
      })),
    );
  } catch (err) {
    console.log(err.response?.data || err.message);
  }
}

getNotifications();
