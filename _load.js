// Rebuilds one "page" string from the JS modules so the tests can slice the engine code out of it.
const fs = require('fs'), path = require('path');
const order = ['core', 'engines', 'algorithms', 'data-structures', 'app'];
const js = order.map(f => fs.readFileSync(path.join(__dirname, '..', 'js', f + '.js'), 'utf8')).join('\n');
module.exports = '<script>' + js + '</script>';
