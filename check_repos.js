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

async function checkRepo(repoName) {
    try {
        const url = `https://api.github.com/repos/m5ham3ds/${repoName}/contents/`;
        const contents = await getJSON(url);
        console.log(`\nRepository: ${repoName}`);
        console.log("Root Items:");
        for (const item of contents.slice(0, 8)) {
            console.log(`- ${item.name} (${item.type})`);
        }
        if (contents.length > 8) {
            console.log(`... and ${contents.length - 8} more items`);
        }
    } catch (err) {
        console.error(`Repository: ${repoName} -> Failed: ${err.message}`);
    }
}

async function main() {
    const list = ['GMXX', 'game', 'Games', 'Gamess', 'Gamex'];
    for (const repo of list) {
        await checkRepo(repo);
    }
}

main();
