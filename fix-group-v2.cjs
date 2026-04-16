const fs = require('fs');
const path = require('path');

function getFiles(dir, ext) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(getFiles(file, ext));
        } else { 
            if (file.endsWith(ext)) results.push(file);
        }
    });
    return results;
}

const cssFiles = getFiles('./src', '.module.css');
for (const cssFile of cssFiles) {
    let cssContent = fs.readFileSync(cssFile, 'utf8');

    // We only process lines with @apply
    let newCssContent = cssContent.split('\n').map(line => {
        if (line.includes('@apply') && /\bgroup\b(?!-)/.test(line)) {
            return line.replace(/\bgroup\b(?!-)/g, '').replace(/\s+;/g, ';').replace(/\s+/g, ' ');
        }
        return line;
    }).join('\n');

    if (newCssContent !== cssContent) {
        fs.writeFileSync(cssFile, newCssContent, 'utf8');
        console.log(`Successfully removed group from: ${cssFile}`);
    }
}
