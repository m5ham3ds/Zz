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
                resolve({
                    status: response.statusCode,
                    body: data
                });
            });
        }).on('error', reject);
    });
}

async function main() {
    console.log("Checking commits for repo GM...");
    try {
        const res = await getJSON('https://api.github.com/repos/m5ham3ds/GM/commits');
        console.log("Status:", res.status);
        console.log("Body (first 500 chars):");
        console.log(res.body.slice(0, 500));
        
        console.log("\nChecking branches for repo GM...");
        const resBranch = await getJSON('https://api.github.com/repos/m5ham3ds/GM/branches');
        console.log("Status:", resBranch.status);
        console.log("Body:", resBranch.body);
    } catch (err) {
        console.error("Failed:", err.message);
    }
}

main();
