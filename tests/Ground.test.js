require('../Ground');

describe('Ground', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create a static Matter.js rectangle body', () => {
      const g = new Ground(600, 400, 1200, 20);

      expect(Matter.Bodies.rectangle).toHaveBeenCalledWith(
        600, 400, 1200, 20,
        { isStatic: true }
      );
    });

    it('should add the body to the world', () => {
      const g = new Ground(600, 400, 1200, 20);
      expect(Matter.World.add).toHaveBeenCalledWith(world, g.body);
    });

    it('should store width and height', () => {
      const g = new Ground(0, 0, 300, 170);
      expect(g.width).toBe(300);
      expect(g.height).toBe(170);
    });
  });

  describe('display', () => {
    it('should draw a brown rectangle at the body position', () => {
      const g = new Ground(600, 400, 1200, 20);
      g.body.position = { x: 600, y: 400 };

      g.display();

      expect(rectMode).toHaveBeenCalledWith(CENTER);
      expect(fill).toHaveBeenCalledWith('brown');
      expect(rect).toHaveBeenCalledWith(600, 400, 1200, 20);
    });

    it('should reflect updated body position', () => {
      const g = new Ground(100, 100, 50, 50);
      g.body.position = { x: 200, y: 300 };

      g.display();

      expect(rect).toHaveBeenCalledWith(200, 300, 50, 50);
    });
  });
});
