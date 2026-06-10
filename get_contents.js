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
    console.log("Fetching repositories for user m5ham3ds...");
    try {
        const repos = await getJSON('https://api.github.com/users/m5ham3ds/repos');
        console.log("Repositories:");
        for (const repo of repos) {
            console.log(`- ${repo.name} (Stars: ${repo.stargazers_count}, Language: ${repo.language})`);
        }
    } catch (err) {
        console.error("Failed:", err.message);
    }
}

main();
