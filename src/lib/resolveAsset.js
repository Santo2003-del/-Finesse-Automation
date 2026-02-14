import fallbackImages from '../content/fallbackImages.json';

export const resolveAsset = (path) => {
    if (!path) return null;

    // 1. If absolute URL or root path, return as is
    if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('/')) {
        return path;
    }

    // 2. Normalize path to get filename
    const filename = path.split('/').pop();
    if (!filename) return null;

    // 3. (Removed assetIndex lookup - adhering to fallback strategy)

    // 7. CLEVER FALLBACK SYSTEM (Themed & Categorized)
    // If the asset is missing, we don't just want a 404. We want a relevant premium placeholder.
    // We try to guess the context from the filename key.

    // 7. CLEVER FALLBACK SYSTEM (Themed & Categorized)
    // If the asset is missing, we don't just want a 404. We want a relevant premium placeholder.
    // We try to guess the context from the filename key.

    const lowerName = filename.toLowerCase();
    let category = 'generic';

    if (lowerName.includes('ppt') || lowerName.includes('project') || lowerName.includes('slide')) {
        category = 'projects';
    } else if (lowerName.includes('service') || lowerName.includes('icon')) {
        category = 'services';
    } else if (lowerName.includes('hero') || lowerName.includes('banner')) {
        category = 'hero';
    } else if (lowerName.includes('logo')) {
        category = 'logos';
    } else if (lowerName.includes('client')) {
        category = 'clients';
    }

    // Get random image from category to avoid repetition
    // Use a hash of the filename to ensure the SAME filename always gets the SAME fallback (stability)
    const images = fallbackImages[category] || fallbackImages.generic;
    const charCodeSum = filename.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = charCodeSum % images.length;

    return images[index];
};

// Helper for explicit category request (e.g. from Hero component)
export const resolveCategory = (category) => {
    const images = fallbackImages[category] || fallbackImages.generic;
    return images[0]; // Return first one or randomize if needed
};

export const toUrl = resolveAsset;
