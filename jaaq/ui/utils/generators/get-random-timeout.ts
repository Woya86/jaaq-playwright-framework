export const getRandomTimeout = (): number => {
  const min = 550;
  const max = 1350;
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
