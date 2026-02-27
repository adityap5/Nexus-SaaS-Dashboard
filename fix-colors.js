const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function (file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.tsx') || file.endsWith('.ts')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('./src');

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Replace text-slate-XYZ without breaking existing dark:text-slate-XYZ
    const map = {
        'text-slate-800': 'text-slate-800 dark:text-slate-100',
        'text-slate-700': 'text-slate-700 dark:text-slate-200',
        'text-slate-600': 'text-slate-600 dark:text-slate-300',
        'text-slate-500': 'text-slate-500 dark:text-slate-400',
        'text-slate-400': 'text-slate-400 dark:text-slate-500',
    };

    // Use a regex that ensures we aren't already prefixing with dark:
    // and aren't suffixing with something else.
    for (const [key, value] of Object.entries(map)) {
        // regex: negative lookbehind for 'dark:', match key, negative lookahead for any word char
        const regex = new RegExp(`(?<!dark:)${key}(?![\\w-])`, 'g');
        content = content.replace(regex, value);
    }

    // Also fix bg-white/40, bg-white/60 etc if they don't have dark: variants already?
    // They usually do in globals.css, but some inline classes might not.

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated: ' + file);
    }
});
