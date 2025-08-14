
export const saveGiftData = (data) => {
  localStorage.setItem("giftData", JSON.stringify(data));
};

export const getGiftData = () => {
  const data = localStorage.getItem("giftData");
  return data ? JSON.parse(data) : null;
};

export const clearGiftData = () => {
  localStorage.removeItem("giftData");
};