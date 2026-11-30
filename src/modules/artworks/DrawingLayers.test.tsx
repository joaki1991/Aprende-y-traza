import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RAINBOW_COLOR } from '@/modules/tracing/drawing';
import { DrawingArtwork } from './DrawingLayers';
import { getDrawing } from './drawings';

describe('capas de láminas', () => {
  it('renderiza rellenos y trazos arcoíris con gradientes SVG', () => {
    const template = getDrawing('letter-a');
    if (!template) {
      throw new Error('Falta la lámina de la letra A');
    }

    const markup = renderToStaticMarkup(
      <DrawingArtwork
        template={template}
        fills={{ [template.regions[0].id]: RAINBOW_COLOR }}
        strokes={[
          {
            color: RAINBOW_COLOR,
            widthRatio: 0.02,
            points: [{ x: 0.1, y: 0.1 }, { x: 0.3, y: 0.3 }],
          },
        ]}
      />,
    );

    expect(markup.match(/<linearGradient/g)).toHaveLength(2);
    expect(markup).toContain('fill="url(#rainbow-fill-');
    expect(markup).toContain('stroke="url(#rainbow-stroke-');
  });
});
