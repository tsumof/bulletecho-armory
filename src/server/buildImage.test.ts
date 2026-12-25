import sharp from 'sharp';
import { expect, it } from 'vitest';
import { short } from '../test/links';
import fn from './buildImage';

const get = (path: string) => fn.fetch(new Request(`http://localhost${path}`));

it('answers with a PNG of the build', async () => {
  const answer = await get(`/img/builds${short('/twinkle/c4b3b3a4-p15p15p15c2bc1ap15000000000')}.png`);
  expect(answer.headers.get('Content-Type')).toBe('image/png');
  const { format, width, height } = await sharp(await answer.arrayBuffer()).metadata();
  expect({ format, width, height }).toEqual({ format: 'png', width: 1200, height: 630 });
});

it('has no image for a path without a build', async () => {
  expect((await get('/img/builds/twinkle.png')).status).toBe(404);
  expect((await get(`/img/builds${short('/nobody/a4000000')}.png`)).status).toBe(404);
});
