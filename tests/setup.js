/**
 * Global test setup: mocks for Matter.js, p5.js, and other browser globals
 * used throughout the Angry Birds game modules.
 */

// --- Matter.js mocks ---

const mockBody = (x, y, w, h) => ({
  position: { x, y },
  angle: 0,
  velocity: { x: 0, y: 0 },
  speed: 0,
});

global.Matter = {
  Engine: {
    create: jest.fn(() => ({ world: global.world })),
    update: jest.fn(),
  },
  World: {
    add: jest.fn(),
    remove: jest.fn(),
  },
  Bodies: {
    rectangle: jest.fn((x, y, w, h, opts) => mockBody(x, y, w, h)),
  },
  Body: {
    setPosition: jest.fn((body, pos) => {
      body.position.x = pos.x;
      body.position.y = pos.y;
    }),
    setAngle: jest.fn((body, angle) => {
      body.angle = angle;
    }),
  },
  Constraint: {
    create: jest.fn((opts) => ({ ...opts })),
  },
};

// Shortcut globals used by game source files
global.Engine = Matter.Engine;
global.World = Matter.World;
global.Bodies = Matter.Bodies;
global.Constraint = Matter.Constraint;
global.world = {};
global.engine = { world: global.world };

// --- p5.js mocks ---

global.loadImage = jest.fn((path) => ({ _path: path, _type: 'image' }));
global.createCanvas = jest.fn((w, h) => ({ width: w, height: h }));
global.image = jest.fn();
global.rect = jest.fn();
global.fill = jest.fn();
global.push = jest.fn();
global.pop = jest.fn();
global.translate = jest.fn();
global.rotate = jest.fn();
global.rectMode = jest.fn();
global.imageMode = jest.fn();
global.stroke = jest.fn();
global.strokeWeight = jest.fn();
global.line = jest.fn();
global.tint = jest.fn();
global.background = jest.fn();
global.CENTER = 'center';
global.PI = Math.PI;
global.height = 400;
global.width = 1200;
global.mouseX = 0;
global.mouseY = 0;
global.keyCode = 0;
