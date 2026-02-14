const fs = require('fs');
const path = require('path');
const https = require('https');

// Target directory for media
const MEDIA_DIR = path.join(__dirname, '../frontend/public/media');

// Specific assets to download (Unsplash IDs or high-quality URLs)
const assets = [
    // About Section
    { name: 'about-vision.jpg', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop' }, // Futuristic abstract
    { name: 'about-team.jpg', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop' }, // Team collaboration
    { name: 'office-interior.jpg', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' }, // Modern office

    // Specific Service Areas
    { name: 'mech-automation.jpg', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop' }, // Mechanical
    { name: 'electrical-panel.jpg', url: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=2070&auto=format&fit=crop' }, // Electrical/Wiring
    { name: 'rnd-lab.jpg', url: 'https://images.unsplash.com/photo-1581093458791-9f302620be85?q=80&w=2070&auto=format&fit=crop' }, // R&D

    // Contact
    { name: 'contact-bg.jpg', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' }, // Corporate building/skyline

    // Projects / Niche
    { name: 'pharma-line.jpg', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop' }, // Pharmaceutical
    { name: 'automotive-assembly.jpg', url: 'https://images.unsplash.com/photo-1625345722303-9114387d84b2?q=80&w=2070&auto=format&fit=crop' }, // Automotive
];

if (!fs.existsSync(MEDIA_DIR)) {
    fs.mkdirSync(MEDIA_DIR, { recursive: true });
}

const downloadImage = (url, filename) => {
    return new Promise((resolve, reject) => {
        const filePath = path.join(MEDIA_DIR, filename);
        const file = fs.createWriteStream(filePath);

        https.get(url, (res) => {
            if (res.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: Status Code ${res.statusCode}`));
                return;
            }
            res.pipe(file);
            file.on('finish', () => {
                file.close(() => {
                    console.log(`Downloaded: ${filename}`);
                    resolve();
                });
            });
        }).on('error', (err) => {
            fs.unlink(filePath, () => { });
            reject(err);
        });
    });
};

const main = async () => {
    console.log('Starting specific asset downloads...');
    for (const asset of assets) {
        try {
            await downloadImage(asset.url, asset.name);
        } catch (error) {
            console.error(`Error downloading ${asset.name}:`, error.message);
        }
    }
    console.log('All specific assets processing complete.');
};

main();
