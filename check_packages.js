const https = require('https');

function getJSON(url) {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0'
            }
        };
        https.get(url, options, (response) => {
            let data = '';
            response.on('data', (chunk) => {
                data += chunk;
            });
            response.on('end', () => {
                if (response.statusCode !== 200) {
                    reject(new Error(`HTTP ${response.statusCode}: ${data}`));
                } else {
                    try {
                        resolve(JSON.parse(data));
                    } catch (e) {
                        reject(e);
                    }
                }
            });
        }).on('error', reject);
    });
}

async function listFilesRecursively(repoName, path = '') {
    try {
        const url = `https://api.github.com/repos/m5ham3ds/${repoName}/contents/${path}`;
        const items = await getJSON(url);
        let files = [];
        for (const item of items) {
            if (item.type === 'file') {
                files.push(item.path);
            } else if (item.type === 'dir') {
                const subFiles = await listFilesRecursively(repoName, item.path);
                files.push(...subFiles);
            }
        }
        return files;
    } catch {
        return [];
    }
}

async function main() {
    const list = ['GMXX', 'Gamex', 'Games'];
    for (const repo of list) {
        console.log(`\n-----------------------------`);
        console.log(`Scanning files for: ${repo}`);
        const files = await listFilesRecursively(repo, 'app/src/main/java');
        console.log(`Found ${files.length} java/kotlin files:`);
        for (const f of files.slice(0, 15)) {
            console.log(`- ${f}`);
        }
        if (files.length > 15) {
            console.log(`... and ${files.length - 15} more`);
        }
    }
}

main();
