import { IMPORTED_LETTER_DRAWINGS } from './importedDrawings';
import {
  DRAWING_OUTLINE as O,
  blushDetail,
  circlePath,
  dropPath,
  ellipsePath,
  eyeDetail,
  eyeSparkle,
  faceDetails,
  roundRectPath,
  smileDetail,
  sunRaysPath,
  type DrawingTemplate,
} from './shapes';

/**
 * Las 27 láminas de las letras.
 * Curvas orgánicas, contornos suaves y regiones amplias y cerradas
 * pensadas para colorear con el dedo a partir de los 4 años.
 */
export const LETTER_DRAWINGS: readonly DrawingTemplate[] = [
  {
    id: 'letter-a',
    kind: 'letter',
    glyph: 'A',
    name: 'Avión',
    regions: [
      {
        id: 'body',
        d: 'M74 222 C74 184 128 168 198 168 C268 168 326 192 332 222 C326 252 268 276 198 276 C128 276 74 260 74 222 Z',
      },
      {
        id: 'wing-top',
        d: 'M148 172 L134 102 C134 90 156 86 172 96 L228 170 Z',
      },
      {
        id: 'wing-bottom',
        d: 'M148 272 L134 342 C134 354 156 358 172 348 L228 274 Z',
      },
      {
        id: 'tail',
        d: 'M78 196 L52 142 C50 132 68 126 82 138 L114 182 Z',
      },
      { id: 'window', d: circlePath(236, 222, 28) },
      { id: 'propeller', d: ellipsePath(342, 222, 12, 24) },
    ],
    details: [
      eyeDetail(229, 214, 5),
      eyeDetail(243, 214, 5),
      eyeSparkle(230.5, 212.5, 1.7),
      eyeSparkle(244.5, 212.5, 1.7),
      smileDetail(236, 231, 18),
      blushDetail(218, 234, 7, 4.5),
      blushDetail(254, 234, 7, 4.5),
      { d: 'M342 182 V262', stroke: O, width: 7 },
    ],
  },
  // Lámina importada de Fluent UI Emoji (MIT); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-b'],
  {
    id: 'letter-c',
    kind: 'letter',
    glyph: 'C',
    name: 'Conejo',
    regions: [
      {
        id: 'body',
        d: 'M128 132 C128 92 130 34 154 30 C178 26 180 82 184 116 C194 110 206 110 216 116 C220 82 222 26 246 30 C270 34 272 92 272 132 C304 154 304 198 278 218 C302 244 296 302 274 328 C252 352 148 352 126 328 C104 302 98 244 122 218 C96 198 96 154 128 132 Z',
      },
      { id: 'belly', d: ellipsePath(200, 286, 48, 38) },
    ],
    details: [
      { d: 'M154 90 C154 68 156 52 160 46 M246 90 C246 68 244 52 240 46', stroke: '#ff8fae', width: 9 },
      ...faceDetails(200, 174, 52),
      { d: ellipsePath(200, 202, 10, 8), fill: '#ff8fae', stroke: 'none' },
      { d: 'M200 210 V218 M200 218 C192 226 184 224 180 218 M200 218 C208 226 216 224 220 218', stroke: O, width: 5 },
      { d: 'M164 208 L132 200 M164 220 L132 226 M236 208 L268 200 M236 220 L268 226', stroke: O, width: 4 },
    ],
  },
  {
    id: 'letter-d',
    kind: 'letter',
    glyph: 'D',
    name: 'Dinosaurio',
    regions: [
      {
        id: 'body',
        d: 'M44 278 C64 252 92 232 120 228 C118 198 136 178 158 172 L162 146 C164 132 178 132 184 146 L190 170 L198 145 C202 131 216 132 222 148 L230 174 C240 171 250 168 260 168 C256 138 278 116 306 116 C336 116 356 138 356 166 C356 190 338 208 314 210 C304 210 296 207 288 202 C294 218 298 236 298 254 C298 280 286 298 264 308 L264 346 C264 366 238 368 232 346 L224 314 C212 320 196 322 180 320 L174 346 C168 368 144 366 144 346 L144 302 C132 296 124 286 120 276 C92 282 68 302 54 304 C44 304 40 292 44 278 Z',
      },
      { id: 'belly', d: ellipsePath(194, 266, 52, 36) },
    ],
    details: [
      eyeDetail(312, 151, 9),
      eyeSparkle(314, 149, 2.5),
      smileDetail(324, 181, 20),
      blushDetail(296, 184, 10, 6),
    ],
  },
  // Lámina importada de Fluent UI Emoji (MIT); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-e'],
  {
    id: 'letter-f',
    kind: 'letter',
    glyph: 'F',
    name: 'Fresa',
    regions: [
      {
        id: 'fruit',
        d: 'M200 122 C282 122 312 184 300 244 C288 304 238 344 200 360 C162 344 112 304 100 244 C88 184 118 122 200 122 Z',
      },
      { id: 'leaf-left', d: 'M200 128 C156 94 110 102 108 134 C144 152 178 146 200 128 Z' },
      { id: 'leaf-right', d: 'M200 128 C244 94 290 102 292 134 C256 152 222 146 200 128 Z' },
      { id: 'leaf-middle', d: 'M198 124 C184 78 210 62 230 80 C232 104 218 120 198 124 Z' },
      { id: 'stem', d: roundRectPath(190, 48, 20, 48, 10) },
    ],
    details: [
      ...faceDetails(200, 234, 52),
      { d: ellipsePath(148, 182, 5, 8), fill: O },
      { d: ellipsePath(252, 182, 5, 8), fill: O },
      { d: ellipsePath(138, 254, 5, 8), fill: O },
      { d: ellipsePath(262, 254, 5, 8), fill: O },
      { d: ellipsePath(172, 302, 5, 8), fill: O },
      { d: ellipsePath(228, 302, 5, 8), fill: O },
    ],
  },
  // Lámina importada de Openclipart (CC0); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-g'],
  {
    id: 'letter-h',
    kind: 'letter',
    glyph: 'H',
    name: 'Helado',
    regions: [
      {
        id: 'cone',
        d: 'M132 218 H268 L210 372 C206 382 194 382 190 372 Z',
      },
      {
        id: 'scoop-bottom',
        d: 'M136 218 C122 218 112 206 112 192 C112 178 122 166 138 162 C128 142 140 124 158 122 C160 96 178 82 198 88 C210 60 244 66 250 96 C274 96 286 116 280 138 C298 144 302 166 288 180 C298 198 286 218 268 218 Z',
      },
    ],
    details: [
      eyeDetail(180, 154, 8),
      eyeDetail(220, 154, 8),
      { d: ellipsePath(200, 176, 10, 7), fill: '#ff8fae', stroke: 'none' },
      { d: 'M200 183 V190 M200 190 C194 197 188 195 185 190 M200 190 C206 197 212 195 215 190', stroke: O, width: 4 },
      { d: 'M168 250 L200 310 M190 246 L222 306', stroke: '#b28a64', width: 4 },
    ],
  },
  {
    id: 'letter-i',
    kind: 'letter',
    glyph: 'I',
    name: 'Isla',
    regions: [
      { id: 'sea', d: ellipsePath(200, 304, 182, 74) },
      { id: 'sand', d: ellipsePath(190, 298, 126, 46) },
      {
        id: 'trunk',
        d: 'M176 294 C168 248 168 210 176 176 L198 176 C192 212 192 250 200 294 Z',
      },
      { id: 'leaf-left', d: 'M186 178 C138 156 104 166 108 192 C142 196 170 190 186 178 Z' },
      { id: 'leaf-right', d: 'M186 178 C234 152 268 160 266 188 C232 194 202 190 186 178 Z' },
      { id: 'leaf-top', d: 'M184 176 C176 132 190 106 212 102 C218 134 206 160 184 176 Z' },
      { id: 'sun', d: circlePath(320, 82, 38) },
    ],
    details: [
      { d: 'M320 34 V20 M320 130 V144 M272 82 H258 M368 82 H382 M286 48 L276 38 M354 48 L364 38', stroke: O, width: 5 },
    ],
  },
  // Lámina importada de Openclipart (CC0); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-j'],
  {
    id: 'letter-k',
    kind: 'letter',
    glyph: 'K',
    name: 'Koala',
    regions: [
      {
        id: 'body',
        d: 'M112 130 C102 100 110 68 136 62 C160 56 178 78 184 100 C194 94 206 94 216 100 C222 78 240 56 264 62 C290 68 298 100 288 130 C306 154 310 188 292 210 C318 230 326 262 312 294 C298 330 258 350 200 350 C142 350 102 330 88 294 C74 262 82 230 108 210 C90 188 94 154 112 130 Z',
      },
      { id: 'belly', d: ellipsePath(200, 286, 48, 38) },
    ],
    details: [
      { d: ellipsePath(142, 116, 22, 32), fill: '#ffb3c8', stroke: 'none' },
      { d: ellipsePath(258, 116, 22, 32), fill: '#ffb3c8', stroke: 'none' },
      eyeDetail(166, 170, 9),
      eyeDetail(234, 170, 9),
      eyeSparkle(168, 168, 2.4),
      eyeSparkle(236, 168, 2.4),
      { d: ellipsePath(200, 202, 22, 30), fill: O, stroke: 'none' },
      { d: 'M200 232 C194 239 186 239 181 234 M200 232 C206 239 214 239 219 234', stroke: O, width: 5 },
    ],
  },
  {
    id: 'letter-l',
    kind: 'letter',
    glyph: 'L',
    name: 'León',
    regions: [
      {
        id: 'mane',
        d: 'M200 46 C224 46 240 63 244 86 C273 74 296 91 292 118 C318 128 324 157 304 176 C328 195 320 224 300 237 C314 266 292 289 268 291 C260 324 232 348 200 348 C168 348 140 324 132 291 C108 289 86 266 100 237 C80 224 72 195 96 176 C76 157 82 128 108 118 C104 91 127 74 156 86 C160 63 176 46 200 46 Z',
      },
      { id: 'face', d: ellipsePath(200, 176, 64, 76) },
    ],
    details: [
      eyeDetail(179, 166, 8),
      eyeDetail(221, 166, 8),
      eyeSparkle(181, 164, 2.4),
      eyeSparkle(223, 164, 2.4),
      blushDetail(154, 198, 10, 6),
      blushDetail(246, 198, 10, 6),
      { d: ellipsePath(200, 194, 12, 9), fill: O, stroke: 'none' },
      { d: 'M200 202 V210 M200 210 C193 218 186 216 182 210 M200 210 C207 218 214 216 218 210', stroke: O, width: 4 },
      { d: 'M152 322 C164 334 180 336 192 326 M208 326 C220 336 236 334 248 322', stroke: O, width: 4 },
    ],
  },
  {
    id: 'letter-m',
    kind: 'letter',
    glyph: 'M',
    name: 'Mariposa',
    regions: [
      { id: 'wing-upper-left', d: 'M190 176 C140 88 58 96 70 166 C76 208 142 222 190 206 Z' },
      { id: 'wing-upper-right', d: 'M210 176 C260 88 342 96 330 166 C324 208 258 222 210 206 Z' },
      { id: 'wing-lower-left', d: 'M190 228 C146 302 84 332 100 266 C112 228 156 220 190 228 Z' },
      { id: 'wing-lower-right', d: 'M210 228 C254 302 316 332 300 266 C288 228 244 220 210 228 Z' },
      { id: 'body', d: ellipsePath(200, 214, 18, 86) },
      { id: 'head', d: circlePath(200, 120, 26) },
    ],
    details: [
      eyeDetail(192, 116, 5),
      eyeDetail(208, 116, 5),
      smileDetail(200, 128, 14),
      { d: 'M188 98 C170 68 150 60 136 62 M212 98 C230 68 250 60 264 62', stroke: O, width: 5 },
      { d: circlePath(124, 156, 15), stroke: O, width: 4 },
      { d: circlePath(276, 156, 15), stroke: O, width: 4 },
      { d: circlePath(130, 268, 11), stroke: O, width: 4 },
      { d: circlePath(270, 268, 11), stroke: O, width: 4 },
    ],
  },
  {
    id: 'letter-n',
    kind: 'letter',
    glyph: 'N',
    name: 'Nube',
    regions: [
      {
        id: 'cloud',
        d: 'M108 250 C66 250 54 202 90 184 C82 140 128 116 162 140 C172 96 240 92 256 138 C304 120 342 158 324 196 C362 212 348 252 310 252 Z',
      },
      { id: 'drop-one', d: dropPath(278, 302, 20) },
      { id: 'drop-two', d: dropPath(206, 320, 20) },
      { id: 'drop-three', d: dropPath(136, 302, 20) },
      { id: 'sun', d: circlePath(322, 82, 36) },
    ],
    details: [
      ...faceDetails(196, 196, 52),
      { d: 'M322 34 V20 M322 130 V144 M274 82 H260 M370 82 H384 M288 48 L278 38 M356 48 L366 38', stroke: O, width: 5 },
    ],
  },
  {
    id: 'letter-enye',
    kind: 'letter',
    glyph: 'Ñ',
    name: 'Ñandú',
    regions: [
      { id: 'body', d: ellipsePath(190, 255, 96, 76) },
      {
        id: 'neck',
        d: 'M232 212 C236 166 244 126 254 112 L286 126 C278 150 272 180 272 216 C258 226 244 224 232 212 Z',
      },
      { id: 'head', d: circlePath(278, 92, 30) },
      { id: 'beak', d: 'M304 86 L340 95 L304 104 Z' },
      { id: 'wing', d: ellipsePath(168, 256, 42, 48) },
      {
        id: 'tail',
        d: 'M132 214 C122 204 106 206 100 220 C86 214 72 224 76 240 C60 246 62 266 78 272 C72 288 86 300 100 294 C102 310 120 314 130 300 C142 294 144 278 136 266 C148 256 146 236 134 228 Z',
      },
      { id: 'leg-left', d: roundRectPath(160, 314, 16, 56, 8) },
      { id: 'leg-right', d: roundRectPath(212, 314, 16, 56, 8) },
      { id: 'foot-left', d: roundRectPath(148, 366, 40, 13, 6) },
      { id: 'foot-right', d: roundRectPath(200, 366, 40, 13, 6) },
    ],
    details: [
      eyeDetail(288, 86, 5.5),
      eyeSparkle(289.5, 84.5, 1.8),
      blushDetail(258, 104, 11, 6),
      { d: 'M270 62 C272 54 276 50 282 48 M278 62 C281 56 286 52 292 50', stroke: O, width: 4 },
      { d: 'M148 246 C158 238 170 236 180 240 M146 262 C158 254 172 252 184 256 M152 278 C164 272 176 270 186 274', stroke: O, width: 4 },
      { d: 'M160 378 H178 M212 378 H230', stroke: O, width: 4 },
      { d: 'M304 95 H318', stroke: O, width: 3 },
    ],
  },
  {
    id: 'letter-o',
    kind: 'letter',
    glyph: 'O',
    name: 'Oso',
    regions: [
      {
        id: 'body',
        d: 'M126 128 C112 104 108 72 130 62 C148 54 164 68 172 90 C190 82 210 82 228 90 C236 68 252 54 270 62 C292 72 288 104 274 128 C294 154 296 184 282 204 C306 222 318 248 314 274 C310 322 270 348 200 348 C130 348 90 322 86 274 C82 248 94 222 118 204 C104 184 106 154 126 128 Z',
      },
      { id: 'belly', d: ellipsePath(200, 292, 52, 34) },
      { id: 'muzzle', d: ellipsePath(200, 204, 42, 28) },
    ],
    details: [
      { d: ellipsePath(136, 96, 17, 22), fill: '#ffb3c8', stroke: 'none' },
      { d: ellipsePath(264, 96, 17, 22), fill: '#ffb3c8', stroke: 'none' },
      eyeDetail(168, 166, 9),
      eyeDetail(232, 166, 9),
      eyeSparkle(170, 164, 2.4),
      eyeSparkle(234, 164, 2.4),
      { d: ellipsePath(200, 196, 13, 10), fill: O, stroke: 'none' },
      { d: 'M200 206 V212 M200 212 C193 220 186 218 182 212 M200 212 C207 220 214 218 218 212', stroke: O, width: 4 },
    ],
  },
  // Lámina importada de Openclipart (CC0); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-p'],
  {
    id: 'letter-q',
    kind: 'letter',
    glyph: 'Q',
    name: 'Queso',
    regions: [
      {
        id: 'wedge',
        d: 'M78 308 L326 308 C334 308 338 302 338 292 L338 156 C338 146 328 142 320 148 L76 294 C68 298 70 308 78 308 Z',
      },
      { id: 'hole-one', d: circlePath(300, 200, 26) },
      { id: 'hole-two', d: circlePath(306, 282, 18) },
      { id: 'hole-three', d: circlePath(150, 284, 16) },
    ],
    details: [
      ...faceDetails(230, 250, 40),
      { d: 'M96 294 H122 M312 300 H330', stroke: O, width: 5 },
    ],
  },
  {
    id: 'letter-r',
    kind: 'letter',
    glyph: 'R',
    name: 'Rana',
    regions: [
      {
        id: 'body',
        d: 'M104 188 C104 154 124 132 150 132 C170 132 184 144 192 158 C197 155 203 155 208 158 C216 144 230 132 250 132 C276 132 296 154 296 188 C316 203 328 226 324 254 C320 278 306 294 286 300 C282 310 278 320 270 328 C284 330 296 328 306 322 C318 314 330 320 332 330 C334 340 324 348 312 350 C294 354 276 346 260 334 C244 344 224 348 200 348 C176 348 156 344 140 334 C124 346 106 354 88 350 C76 348 66 340 68 330 C70 320 82 314 94 322 C104 328 116 330 130 328 C122 320 118 310 114 300 C94 294 80 278 76 254 C72 226 84 203 104 188 Z',
      },
      { id: 'belly', d: ellipsePath(200, 276, 58, 38) },
    ],
    details: [
      eyeDetail(154, 178, 11),
      eyeDetail(246, 178, 11),
      eyeSparkle(156, 176, 3),
      eyeSparkle(248, 176, 3),
      smileDetail(200, 224, 48),
      blushDetail(126, 238, 14, 8),
      blushDetail(274, 238, 14, 8),
      {
        d: 'M78 337 C84 332 90 332 96 337 M100 341 C106 336 112 336 118 341 M122 337 C128 332 134 332 140 337 M260 337 C266 332 272 332 278 337 M282 341 C288 336 294 336 300 341 M304 337 C310 332 316 332 322 337',
        stroke: O,
        width: 4,
      },
    ],
  },
  {
    id: 'letter-s',
    kind: 'letter',
    glyph: 'S',
    name: 'Sol',
    regions: [
      { id: 'rays', d: sunRaysPath(200, 200, 98, 148, 12) },
      { id: 'face', d: circlePath(200, 200, 92) },
    ],
    details: [...faceDetails(200, 198, 54)],
  },
  // Lámina importada de Fluent UI Emoji (MIT); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-t'],
  // Lámina importada de Fluent UI Emoji (MIT); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-u'],
  // Lámina importada de Openclipart (CC0); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-v'],
  {
    id: 'letter-w',
    kind: 'letter',
    glyph: 'W',
    name: 'Waffle',
    regions: [
      { id: 'waffle', d: roundRectPath(70, 90, 260, 220, 30) },
      { id: 'square-1', d: roundRectPath(106, 106, 52, 52, 12) },
      // La mantequilla ocupa el hueco central de la fila superior, sin tapar
      // el contorno de otra casilla.
      { id: 'butter', d: roundRectPath(168, 102, 64, 60, 16) },
      { id: 'square-3', d: roundRectPath(242, 106, 52, 52, 12) },
      { id: 'square-4', d: roundRectPath(106, 174, 52, 52, 12) },
      { id: 'square-5', d: roundRectPath(174, 174, 52, 52, 12) },
      { id: 'square-6', d: roundRectPath(242, 174, 52, 52, 12) },
      { id: 'square-7', d: roundRectPath(106, 242, 52, 52, 12) },
      { id: 'square-8', d: roundRectPath(174, 242, 52, 52, 12) },
      { id: 'square-9', d: roundRectPath(242, 242, 52, 52, 12) },
    ],
  },
  {
    id: 'letter-x',
    kind: 'letter',
    glyph: 'X',
    name: 'Xilófono',
    regions: [
      { id: 'base', d: roundRectPath(56, 302, 288, 36, 18) },
      { id: 'bar-one', d: roundRectPath(74, 118, 252, 32, 16) },
      { id: 'bar-two', d: roundRectPath(96, 166, 208, 32, 16) },
      { id: 'bar-three', d: roundRectPath(118, 214, 164, 32, 16) },
      { id: 'bar-four', d: roundRectPath(140, 262, 120, 32, 16) },
    ],
    details: [
      { d: 'M200 134 V104 M200 182 V150 M200 230 V198 M200 278 V246', stroke: O, width: 5 },
      { d: 'M298 92 L342 58', stroke: O, width: 6 },
      { d: circlePath(344, 56, 13), fill: '#ffb3c8', stroke: O, width: 4 },
    ],
  },
  // Lámina importada de Fluent UI Emoji (MIT); ver docs/svg-sources.md.
  IMPORTED_LETTER_DRAWINGS['letter-y'],
  {
    id: 'letter-z',
    kind: 'letter',
    glyph: 'Z',
    name: 'Zorro',
    regions: [
      {
        id: 'head',
        d: 'M120 148 L100 100 C96 87 112 84 128 94 L174 120 C190 114 210 114 226 120 L272 94 C288 84 304 87 300 100 L280 148 C304 168 316 194 314 222 C312 252 290 274 264 284 C242 294 222 298 200 300 C178 298 158 294 136 284 C110 274 88 252 86 222 C84 194 96 168 120 148 Z',
      },
      {
        id: 'ear-left',
        d: 'M118 105 C130 108 145 116 157 124 C146 128 137 132 128 137 C122 127 119 116 118 105 Z',
      },
      {
        id: 'ear-right',
        d: 'M282 105 C270 108 255 116 243 124 C254 128 263 132 272 137 C278 127 281 116 282 105 Z',
      },
      {
        id: 'snout',
        d: 'M132 214 C147 190 172 178 200 178 C228 178 253 190 268 214 C258 244 232 265 200 274 C168 265 142 244 132 214 Z',
      },
      { id: 'body', d: ellipsePath(200, 338, 62, 38) },
      { id: 'tail', d: 'M259 326 C300 338 334 318 340 288 C346 260 330 242 312 244 C294 246 289 266 304 278 C314 274 322 282 317 292 C310 308 286 320 259 326 Z' },
      { id: 'tail-tip', d: 'M313 257 C325 258 331 270 328 280 C320 273 314 270 307 269 C304 263 307 258 313 257 Z' },
    ],
    details: [
      eyeDetail(168, 198, 9),
      eyeDetail(232, 198, 9),
      eyeSparkle(170, 196, 2.4),
      eyeSparkle(234, 196, 2.4),
      blushDetail(148, 226, 9, 5),
      blushDetail(252, 226, 9, 5),
      { d: ellipsePath(200, 228, 9, 7), fill: O },
      { d: 'M200 235 V243 M200 243 C193 251 185 249 181 243 M200 243 C207 251 215 249 219 243', stroke: O, width: 4 },
    ],
  },
] as const;