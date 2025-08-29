// src/utils/imageImporter.js
export const importImage = (imageName) => {
  try {
    // Vite's way of importing images dynamically
    return new URL(`../assets/${imageName}`, import.meta.url).href;
  } catch (err) {
    console.error(`Image not found: ${imageName}`, err);
    // Return a placeholder image
    return 'https://via.placeholder.com/300x200?text=Image+Not+Found';
  }
};