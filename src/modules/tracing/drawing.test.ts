import { describe, expect, it } from 'vitest';
import {
  DEFAULT_DOODLE_BRUSH,
  DOODLE_BRUSH_SIZES,
  DOODLE_COLORS,
  RAINBOW_COLOR,
  RAINBOW_STOPS,
  appendDoodlePoint,
  doodlePaint,
  doodleStrokeWidth,
  toDoodlePoint,
  type DoodleStroke,
} from './drawing';

const size = { width: 300, height: 400 };

function strokeWith(points: DoodleStroke['points']): DoodleStroke {
  return { color: DOODLE_COLORS[0].value, widthRatio: 0.04, points };
}

describe('coordenadas del lienzo', () => {
  it('convierte coordenadas del puntero a valores normalizados', () => {
    expect(toDoodlePoint(150, 200, { left: 0, top: 0, width: 300, height: 400 })).toEqual({
      x: 0.5,
      y: 0.5,
    });
  });

  it('recorta los puntos que se salen del lienzo', () => {
    const point = toDoodlePoint(-50, 900, { left: 10, top: 10, width: 200, height: 100 });
    expect(point).toEqual({ x: 0, y: 1 });
  });
});

describe('trazos del lienzo', () => {
  it('añade el primer punto siempre', () => {
    const stroke = strokeWith([]);
    expect(appendDoodlePoint(stroke, { x: 0.2, y: 0.3 }, size)).toBe(true);
    expect(stroke.points).toEqual([{ x: 0.2, y: 0.3 }]);
  });

  it('descarta puntos demasiado cercanos para ahorrar memoria', () => {
    const stroke = strokeWith([{ x: 0.5, y: 0.5 }]);
    expect(appendDoodlePoint(stroke, { x: 0.5001, y: 0.5 }, size)).toBe(false);
    expect(appendDoodlePoint(stroke, { x: 0.55, y: 0.5 }, size)).toBe(true);
    expect(stroke.points).toHaveLength(2);
  });

  it('mantiene un grosor mínimo legible', () => {
    const stroke = strokeWith([{ x: 0, y: 0 }]);
    expect(doodleStrokeWidth(stroke, size)).toBe(12);
    expect(doodleStrokeWidth({ ...stroke, widthRatio: 0.001 }, size)).toBe(3);
  });

  it('define una paleta válida con un color arcoíris', () => {
    expect(DOODLE_COLORS).toHaveLength(18);
    expect(new Set(DOODLE_COLORS.map((color) => color.id)).size).toBe(DOODLE_COLORS.length);
    expect(new Set(DOODLE_COLORS.map((color) => color.value)).size).toBe(DOODLE_COLORS.length);
    expect(
      DOODLE_COLORS.every(
        (color) => color.value === RAINBOW_COLOR || /^#[0-9a-f]{6}$/i.test(color.value),
      ),
    ).toBe(true);
    expect(DOODLE_COLORS.map((color) => color.id)).toEqual(
      expect.arrayContaining([
        'rojo',
        'rosa',
        'rosa-claro',
        'naranja',
        'amarillo',
        'verde-claro',
        'verde-oscuro',
        'azul-claro',
        'azul-oscuro',
        'turquesa',
        'morado',
        'lila',
        'marron',
        'beige',
        'gris',
        'negro',
        'blanco',
        'arcoiris',
      ]),
    );
  });

  it('pinta el color arcoíris con un degradado y conserva los colores sólidos', () => {
    const addedStops: { offset: number; color: string }[] = [];
    let gradientCalls = 0;
    const gradient = {
      addColorStop: (offset: number, color: string) => {
        addedStops.push({ offset, color });
      },
    };
    const context = {
      createLinearGradient: () => {
        gradientCalls += 1;
        return gradient;
      },
    } satisfies Pick<CanvasRenderingContext2D, 'createLinearGradient'>;

    expect(doodlePaint(context, RAINBOW_COLOR, size)).toBe(gradient);
    expect(addedStops).toEqual(RAINBOW_STOPS);
    expect(doodlePaint(context, '#ff6fa5', size)).toBe('#ff6fa5');
    expect(gradientCalls).toBe(1);
  });

  it('repite tres veces la secuencia del arcoíris en el degradado', () => {
    expect(
      RAINBOW_STOPS.filter((stop) => stop.color === '#e8453c').map((stop) => stop.offset),
    ).toEqual([0, 1 / 3, 2 / 3, 1]);
  });

  it('ofrece tres grosores de pincel crecientes y un valor por defecto', () => {
    expect(DOODLE_BRUSH_SIZES).toHaveLength(3);
    const widths = DOODLE_BRUSH_SIZES.map((size) => size.value);
    expect(widths).toEqual([...widths].sort((a, b) => a - b));
    expect(DOODLE_BRUSH_SIZES.some((size) => size.value === DEFAULT_DOODLE_BRUSH)).toBe(true);
  });
});
