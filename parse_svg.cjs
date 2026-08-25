const fs = require('fs');

const content = fs.readFileSync('d:\\Project\\Mindspark\\src\\assets\\evs\\Winged Buddies\\ecosystem\\fishowl.svg', 'utf8');

// The file might be huge due to base64, so let's match things that are NOT base64 data.
const styleMatch = content.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
if (styleMatch) {
    console.log("STYLE:");
    console.log(styleMatch[1]);
}

const animateMatches = content.match(/<animate[^>]*>/gi);
if (animateMatches) {
    console.log("ANIMATE TAGS:");
    animateMatches.forEach(m => console.log(m));
}

const gMatches = content.match(/<g[^>]*>/gi);
if (gMatches) {
    console.log("G TAGS:");
    gMatches.forEach(m => console.log(m));
}

const clipMatches = content.match(/<clipPath[^>]*>([\s\S]*?)<\/clipPath>/i);
if (clipMatches) {
    console.log("CLIP PATH:");
    console.log(clipMatches[0]);
}

console.log("Done parsing.");
