// src/utils/imageUtils.js

// Vite-compatible image import function
export const getImageUrl = (imageName) => {
  try {
    // Vite's way of dynamically importing images
    const imageUrl = new URL(`../assets/${imageName}`, import.meta.url).href;
    return imageUrl;
  } catch (error) {
    console.error('Error loading image:', imageName, error);
    return 'https://via.placeholder.com/300x200?text=Image+Not+Found';
  }
};

// Alternative: Manual image mapping (more reliable)
// Import images directly first, then create a mapping
const imageModules = import.meta.glob('../assets/*.{jpg,jpeg,png,gif,webp}', { eager: true });

// Create a mapping of filename to URL
const imageMap = {};
for (const path in imageModules) {
  const fileName = path.split('/').pop();
  imageMap[fileName] = imageModules[path].default;
}

export const getMappedImageUrl = (imageName) => {
  return imageMap[imageName] || 'https://via.placeholder.com/300x200?text=Image+Not+Found';
};