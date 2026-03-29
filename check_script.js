const fs = require('fs');
const html = fs.readFileSync('index (2).html', 'utf8');
const matches = html.match(/<script[^>]*>([\s\S]*)<\/script>/gi);
if (!matches) { console.error('No scripts found'); process.exit(1); }
const script = matches[matches.length-1].replace(/<script[^>]*>|<\/script>/gi, '');
try { new Function(script); console.log('SYNTAX OK'); } catch (e) { console.error('SYNTAX ERROR', e.message); process.exit(1); }
