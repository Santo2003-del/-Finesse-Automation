import mediaMap from '../content/mediaMap.json';

/**
 * Resolves an image path based on category or specific path.
 * If the path starts with '/', it is treated as a direct path.
 * Otherwise, it attempts to find a matching image in mediaMap based on options.
 * 
 * @param {string} src - The image source path or category key
 * @param {object} options - Options for resolution
 * @param {string} options.category - The category in mediaMap to pull from (hero, services, etc.)
 * @param {number} options.index - The index to use for deterministic modification
 * @returns {string} The resolved image path
 */
export const resolveImage = (src, options = {}) => {
    // 1. Direct path check (local or external)
    if (src && (src.startsWith('/') || src.startsWith('http'))) {
        return src;
    }

    // 2. Category lookup
    const category = options.category || (src && mediaMap[src] ? src : 'generic');
    const images = mediaMap[category] || mediaMap.generic;

    if (!images || images.length === 0) {
        return '/media/placeholder.jpg';
    }

    // 3. Deterministic selection based on index or random
    let selectedImage;
    if (typeof options.index === 'number') {
        selectedImage = images[options.index % images.length];
    } else {
        // Simple random if no index provided (avoid if possible for SSR consistency)
        selectedImage = images[Math.floor(Math.random() * images.length)];
    }

    return selectedImage;
};

export const getRandomImage = (category) => {
    return resolveImage(null, { category });
};
