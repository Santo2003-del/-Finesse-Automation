const fs = require('fs');
const path = require('path');
const https = require('https');

const outputDir = path.join(__dirname, '../frontend/public/media');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Curated list of high-quality Unsplash images (Industrial/Premium/Warm)
// Using standard ID-based URLs for reliability
const images = [
    // HERO (Big, Cinematic, Factory)
    { name: 'hero-01.jpg', url: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1920&auto=format&fit=crop' }, // Robotic Arm Dark
    { name: 'hero-02.jpg', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1920&auto=format&fit=crop' }, // Factory Floor
    { name: 'hero-03.jpg', url: 'https://images.unsplash.com/photo-1537498425277-c283d32ef9db?q=80&w=1920&auto=format&fit=crop' }, // Conveyor Texture
    { name: 'hero-04.jpg', url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1920&auto=format&fit=crop' }, // Sparks/Welding
    { name: 'hero-05.jpg', url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1920&auto=format&fit=crop' }, // Modern CNC

    // SERVICES (Specific Machines/Engineers)
    { name: 'service-01.jpg', url: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=800&auto=format&fit=crop' }, // Engineer with Tablet
    { name: 'service-02.jpg', url: 'https://images.unsplash.com/photo-1621905252507-b354f603c734?q=80&w=800&auto=format&fit=crop' }, // Robotic Welding
    { name: 'service-03.jpg', url: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=800&auto=format&fit=crop' }, // Control Panel
    { name: 'service-04.jpg', url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop' }, // Electrical Wiring
    { name: 'service-05.jpg', url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800&auto=format&fit=crop' }, // Technical Drawing
    { name: 'service-06.jpg', url: 'https://images.unsplash.com/photo-1531297461136-82lw8zp1d90?q=80&w=800&auto=format&fit=crop' }, // Electronics

    // INDUSTRIES
    { name: 'industry-01.jpg', url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=600&auto=format&fit=crop' }, // Automotive
    { name: 'industry-02.jpg', url: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=600&auto=format&fit=crop' }, // Pharma/Lab
    { name: 'industry-03.jpg', url: 'https://images.unsplash.com/photo-1555664424-778a69022365?q=80&w=600&auto=format&fit=crop' }, // Electronics Lines
    { name: 'industry-04.jpg', url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop' }, // Coding/Tech

    // PROJECTS
    { name: 'project-01.jpg', url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop' },
    { name: 'project-02.jpg', url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd9009?q=80&w=800&auto=format&fit=crop' },
    { name: 'project-03.jpg', url: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=800&auto=format&fit=crop' },
    { name: 'project-04.jpg', url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=800&auto=format&fit=crop' }, // Blueprint

    // PLACEHOLDERS
    { name: 'placeholder.jpg', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop' }, // Tech texture
    { name: 'bg-mesh-01.jpg', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1920&auto=format&fit=crop' }  // Dark Mesh
];

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(filepath);
        https.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`Downloaded: ${path.basename(filepath)}`);
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(filepath, () => { });
            reject(err);
        });
    });
};

const main = async () => {
    console.log('Starting asset download...');
    for (const img of images) {
        try {
            await downloadImage(img.url, path.join(outputDir, img.name));
        } catch (error) {
            console.error(`Error downloading ${img.name}:`, error.message);
        }
    }
    console.log('All assets downloaded.');
};

main();
