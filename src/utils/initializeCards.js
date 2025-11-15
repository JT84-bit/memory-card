import { v4 as uuidv4 } from 'uuid';

export const initializeCards = (images) => {
  return images.map((image) => ({
    id: uuidv4(),
    image,
  }));
};
