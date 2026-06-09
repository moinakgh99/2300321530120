const priorityWeight = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const getTopNotifications = (notifications) => {
  const ranked = notifications.map((item) => ({
    ...item,
    score:
      priorityWeight[item.Type] * 1000000000 +
      new Date(item.Timestamp).getTime(),
  }));

  ranked.sort((a, b) => b.score - a.score);

  return ranked.slice(0, 10);
};
