import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { classroom, workshop } from '../src/lib/products';

describe('accesos a productos', () => {
  it('las rutas cortas de Firebase apuntan a las mismas direcciones que la interfaz', () => {
    const site = JSON.parse(readFileSync('firebase.json', 'utf8')).hosting.find((h: { target: string }) => h.target === 'app');
    expect(site.redirects.map((r: { destination: string }) => r.destination)).toEqual([classroom, workshop]);
  });
});
