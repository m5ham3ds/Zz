const fs = require('fs');

async function main() {
    const urls = [
        'https://github.com/m5ham3ds/Gamex/archive/refs/heads/main.zip',
        'https://github.com/m5ham3ds/Gamex/archive/refs/heads/master.zip',
        'https://github.com/m5ham3ds/Gamex/zipball/main'
    ];
    
    for (const url of urls) {
        console.log(`Trying to download from: ${url}...`);
        try {
            const response = await fetch(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
                }
            });
            if (!response.ok) {
                console.log(`HTTP ${response.status} from ${url}`);
                continue;
            }
            const arrayBuffer = await response.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            
            // Check magic bytes
            if (buffer[0] === 0x50 && buffer[1] === 0x4B && buffer[2] === 0x03 && buffer[3] === 0x04) {
                fs.writeFileSync('repo.zip', buffer);
                console.log(`Successfully downloaded valid ZIP (Size: ${buffer.length} bytes)`);
                return;
            } else {
                console.log(`Downloaded content is not a valid zip archive (starts with ${buffer.slice(0, 4).toString('hex')})`);
                // Print a small sample of text if it's HTML
                console.log(buffer.slice(0, 300).toString('utf-8'));
            }
        } catch (err) {
            console.error(`Failed to download from ${url}: ${err.message}`);
        }
    }
    throw new Error('Could not download valid ZIP package for Gamex');
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
