export const getImageUrl = (imagePath) => {
  // Handle external URLs
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Handle local assets with Vite's import.meta.url
  try {
    // Remove any leading slash for the assets folder
    const assetPath = imagePath.replace('/src/assets/', '');
    return new URL(`../assets/${assetPath}`, import.meta.url).href;
  } catch (error) {
    console.error('Error loading image:', imagePath, error);
    return 'https://via.placeholder.com/300x200?text=Image+Not+Found';
  }
};