import { COLORS } from "../common/locale";

export const getRandomColor = () => {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
};
