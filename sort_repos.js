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

async function main() {
    try {
        const repos = await getJSON('https://api.github.com/users/m5ham3ds/repos');
        const sorted = repos.sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
        console.log("Recently Pushed Repositories:");
        for (const repo of sorted.slice(0, 10)) {
            console.log(`- ${repo.name} (Pushed: ${repo.pushed_at}, Lang: ${repo.language})`);
        }
    } catch (err) {
        console.error("Failed:", err.message);
    }
}

main();
