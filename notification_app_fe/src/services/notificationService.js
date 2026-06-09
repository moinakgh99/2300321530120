import axios from "axios";

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtb2luYWsuMjNiMTUzMTAxMUBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTkyMDIzLCJpYXQiOjE3ODA5OTExMjMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJlYzU5NTZjOC05ZTIxLTQ1OGEtYTgxZS1kYWM4NDc2MjRkMzEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtb2luYWsgZ2hvc2giLCJzdWIiOiJlN2MwMmFmYS04YmU1LTRmZGMtYTUzNy0yODdjZWJhZWM2MmYifSwiZW1haWwiOiJtb2luYWsuMjNiMTUzMTAxMUBhYmVzLmFjLmluIiwibmFtZSI6Im1vaW5hayBnaG9zaCIsInJvbGxObyI6IjIzMDAzMjE1MzAxMjAiLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiJlN2MwMmFmYS04YmU1LTRmZGMtYTUzNy0yODdjZWJhZWM2MmYiLCJjbGllbnRTZWNyZXQiOiJaZGNybkd4RUpzeENLeEtSIn0.o3v7GxDaAG3ypSGSp-xb5Yrahetlq08bcaCYod37vGc";

export const fetchNotifications = async () => {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications?limit=10&page=1",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      },
    );

    console.log(response.data);

    return response.data.notifications;
  } catch (error) {
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);
    console.log("HEADERS:", error.response?.headers);

    return [];
  }
};
