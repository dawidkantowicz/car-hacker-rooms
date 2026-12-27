// Prints every link in the library as a Markdown list, so the link checker can read them.
// (content.js builds some addresses from parts, so the checker can't find them there by itself.)
const fs = require('fs'), vm = require('vm');
const LIB = vm.runInNewContext(fs.readFileSync('content.js', 'utf8') + ';LIB');
for (const [title, url] of Object.values(LIB)) console.log(`- [${title}](${url})`);

// The website itself, and the files it can't work without.
const SITE = 'https://dawidkantowicz.github.io/car-hacker-rooms/';
for (const file of ['', 'app.js', 'content.js', 'fonts.css', 'preview.png']) console.log(`- [This site: ${file || 'front page'}](${SITE}${file})`);
