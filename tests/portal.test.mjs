import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { products } from '../src/lib/products.ts';

test('Los accesos cortos de Firebase abren el login de cada producto con cuenta', () => {
  const config = JSON.parse(readFileSync('firebase.json', 'utf8'));
  const site = config.hosting.find(item => item.target === 'app');
  const apps = products.filter(item => item.url);
  assert.deepEqual(apps.map(item => item.id), ['iaprende', 'cnc-master']);
  for (const app of apps) {
    const redirect = site.redirects.find(rule => rule.source === '/' + app.id);
    assert.equal(redirect.destination, app.url);
    assert.equal(new URL(app.url).protocol, 'https:');
    assert.equal(new URL(app.url).pathname, '/login');
  }
});

test('Cada producto tiene un identificador único e interés válido en Contacto', () => {
  const form = readFileSync('src/pages/Contacto.tsx', 'utf8');
  assert.equal(new Set(products.map(item => item.id)).size, products.length);
  for (const product of products) {
    assert.ok(form.includes("id: '" + product.interest + "'"));
    if (product.status) assert.equal(product.url, undefined);
  }
});
