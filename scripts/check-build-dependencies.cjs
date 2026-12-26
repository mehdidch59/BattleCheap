const assert = require('node:assert/strict');
const { optimize } = require('svgo');
const RenderKid = require('renderkid');
const { selectAll } = require('css-select');
const { parseDocument } = require('htmlparser2');

// Exercise the consumers of the security overrides, including the HTML error
// renderer that is not used by a successful production build.
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">'
    + '<style>.icon {fill:red}</style><g class="icon">'
    + '<path d="M0 0h24v24H0z"/></g></svg>';
const optimized = optimize(svg).data;
assert.match(optimized, /<svg/);
assert.match(optimized, /red/);
assert.doesNotMatch(optimized, /<style/);

const rendered = new RenderKid().render('<div><span>Build error formatting</span></div>');
assert.match(rendered, /Build error formatting/);

const document = parseDocument('<ul><li>first</li><li>second</li><li>third</li></ul>');
const matches = selectAll('ul > li:nth-child(2)', document);
assert.equal(matches.length, 1);
assert.equal(matches[0].children[0].data, 'second');

console.log('Build dependency compatibility checks passed.');
