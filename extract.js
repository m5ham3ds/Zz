const { execSync } = require('child_process');
const fs = require('fs');

try {
    console.log("Checking if unzip command is available...");
    execSync('unzip -v');
    console.log("unzip is available. Extracting repo.zip...");
    execSync('unzip -o repo.zip');
    console.log("Extraction complete!");
} catch (err) {
    console.error("Unzip command failed or not available:", err.message);
    console.log("Trying alternative extraction method using node packages if needed...");
}
