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

    const matches = Array.from(cssContent.matchAll(/\.([a-zA-Z0-9_\-]+)\s*\{[^}]*@apply\b([^};]+)/g));
    const classesToUpdate = [];

    matches.forEach(match => {
        const fullApply = match[2];
        if (/(^|\s)group(\s|$)/.test(fullApply)) {
            classesToUpdate.push(match[1]);
        }
    });

    if (classesToUpdate.length > 0) {
        cssContent = cssContent.replace(/(^|\s)group(\s|$)/g, '$1$2').replace(/\s+/g, ' '); // Clean spaces
        fs.writeFileSync(cssFile, cssContent, 'utf8');
        console.log(`Removed group from CSS: ${cssFile}`);

        const tsxFile = cssFile.replace('.module.css', '.tsx');
        if (fs.existsSync(tsxFile)) {
            let tsxContent = fs.readFileSync(tsxFile, 'utf8');
            let hasChanges = false;
            
            classesToUpdate.forEach(cls => {
                // We're going to try to append "group" to the className in TSX.
                // It usually looks like `styles.clsname`
                const regex = new RegExp(`styles\\.${cls}(?=[\\s,}])`, 'g');
                
                if (tsxContent.includes(`styles.${cls}`)) {
                    tsxContent = tsxContent.replace(regex, `(styles.${cls} + " group")`);
                    hasChanges = true;
                }
            });

            if (hasChanges) {
                fs.writeFileSync(tsxFile, tsxContent, 'utf8');
                console.log(`Updated TSX: ${tsxFile}`);
            }
        }
    }
}
