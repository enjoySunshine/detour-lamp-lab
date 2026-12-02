const test = require('node:test');
const assert = require('node:assert');
const { shortestPath } = require('./');

test('an empty stage keeps the two ends and a block adds a bend', () => {
  const open = shortestPath([0, 0], [1, 1]);
  assert.deepEqual(open.geometry.coordinates, [[0, 0], [1, 1]]);
  const block = { type: 'Feature', properties: { name: 'box' }, geometry: { type: 'Polygon', coordinates: [[[0.4, 0.2], [0.7, 0.2], [0.7, 0.8], [0.4, 0.8], [0.4, 0.2]]] } };
  const around = shortestPath([0, 0], [1, 1], { obstacles: block, resolution: 20 });
  assert.ok(around.geometry.coordinates.length > 2);
  assert.deepEqual(around.geometry.coordinates[0], [0, 0]);
  assert.equal(block.properties.name, 'box');
});
