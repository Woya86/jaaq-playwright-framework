export const generateNewEmailPrefix = (): string => {
  const timestamp: number = new Date().getTime();
  const randomNumber: number = Math.floor(Math.random() * 10000);
  return `${timestamp}${randomNumber}`;
};
