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

function getString(url) {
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
                    resolve(null);
                } else {
                    resolve(data);
                }
            });
        }).on('error', () => resolve(null));
    });
}

async function checkDetails(repoName) {
    const rawReadmeUrl = `https://raw.githubusercontent.com/m5ham3ds/${repoName}/main/README.md`;
    const readme = await getString(rawReadmeUrl);
    
    // Also try to find app_name from strings.xml
    const stringsUrl = `https://raw.githubusercontent.com/m5ham3ds/${repoName}/main/app/src/main/res/values/strings.xml`;
    const stringsXml = await getString(stringsUrl);
    let appName = 'Unknown';
    if (stringsXml) {
        const match = stringsXml.match(/<string name="app_name">(.*?)<\/string>/);
        if (match) {
            appName = match[1];
        }
    }
    
    console.log(`\n=============================`);
    console.log(`Repository: ${repoName}`);
    console.log(`App Name: ${appName}`);
    if (readme) {
        console.log(`README (first 300 chars):\n${readme.slice(0, 300)}`);
    } else {
        console.log("README: Not found or empty");
    }
}

async function main() {
    const list = ['GMXX', 'game', 'Games', 'Gamess', 'Gamex'];
    for (const repo of list) {
        await checkDetails(repo);
    }
}

main();
