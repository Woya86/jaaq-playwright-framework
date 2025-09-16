export const getRandomNumber = (number1: number, number2: number): number => {
  const num1 = number1;
  const num2 = number2;

  const randomIndex = Math.floor(Math.random() * num1) + num2;
  return randomIndex;
};
