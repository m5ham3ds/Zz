const fs = require('fs');
const path = require('path');

function copyFolderRecursiveSync(source, target) {
    let files = [];

    // Check if folder needs to be created or integrated
    const targetFolder = target;
    if (!fs.existsSync(targetFolder)) {
        fs.mkdirSync(targetFolder, { recursive: true });
    }

    // Read files and directories
    if (fs.lstatSync(source).isDirectory()) {
        files = fs.readdirSync(source);
        files.forEach((file) => {
            const curSource = path.join(source, file);
            const curTarget = path.join(target, file);
            if (fs.lstatSync(curSource).isDirectory()) {
                copyFolderRecursiveSync(curSource, curTarget);
            } else {
                fs.copyFileSync(curSource, curTarget);
            }
        });
    }
}

function deleteFolderRecursiveSync(directoryPath) {
    if (fs.existsSync(directoryPath)) {
        fs.readdirSync(directoryPath).forEach((file) => {
            const curPath = path.join(directoryPath, file);
            if (fs.lstatSync(curPath).isDirectory()) {
                deleteFolderRecursiveSync(curPath);
            } else {
                fs.unlinkSync(curPath);
            }
        });
        fs.rmdirSync(directoryPath);
    }
}

async function main() {
    const sourceDir = '/Gamex-main';
    const targetDir = '/';

    console.log("Starting merge of imported files...");

    // Remove existing directories to prevent mixing stale skeleton files with game code
    const dirsToDelete = ['/app', '/gradle'];
    dirsToDelete.forEach(dir => {
        if (fs.existsSync(dir)) {
            console.log(`Deleting existing directory: ${dir}`);
            deleteFolderRecursiveSync(dir);
        }
    });

    // Copy all content from Gamex-main to root
    const items = fs.readdirSync(sourceDir);
    items.forEach(item => {
        const sourcePath = path.join(sourceDir, item);
        const targetPath = path.join(targetDir, item);
        
        if (fs.lstatSync(sourcePath).isDirectory()) {
            console.log(`Copying folder: ${item}`);
            copyFolderRecursiveSync(sourcePath, targetPath);
        } else {
            console.log(`Copying file: ${item}`);
            fs.copyFileSync(sourcePath, targetPath);
        }
    });

    console.log("Merge completed successfully!");
}

main().catch(err => {
    console.error("Merge failed:", err);
    process.exit(1);
});
