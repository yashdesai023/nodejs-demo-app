const fs = require('fs');
const path = require('path');

console.log('Running functionality tests...');

const indexPath = path.join(__dirname, '../public/index.html');
if (fs.existsSync(indexPath)) {
    console.log('✅ PASS: index.html exists');
} else {
    console.error('❌ FAIL: index.html missing');
    process.exit(1);
}

const stylePath = path.join(__dirname, '../public/style.css');
if (fs.existsSync(stylePath)) {
    console.log('✅ PASS: style.css exists');
} else {
    console.error('❌ FAIL: style.css missing');
    process.exit(1);
}

console.log('Test suite completed successfully.');
process.exit(0);
