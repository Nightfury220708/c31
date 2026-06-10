require('../BaseClass');
require('../Box');

describe('Box', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create a rectangle body with given dimensions', () => {
      const box = new Box(700, 320, 70, 70);

      expect(Matter.Bodies.rectangle).toHaveBeenCalledWith(
        700, 320, 70, 70,
        { restitution: 0.8, friction: 1.0, density: 1.0 }
      );
    });

    it('should load the wood1 image', () => {
      const box = new Box(700, 320, 70, 70);
      expect(loadImage).toHaveBeenCalledWith('sprites/wood1.png');
      expect(box.image).toEqual({ _path: 'sprites/wood1.png', _type: 'image' });
    });

    it('should inherit width and height from BaseClass', () => {
      const box = new Box(0, 0, 100, 200);
      expect(box.width).toBe(100);
      expect(box.height).toBe(200);
    });

    it('should add the body to the world', () => {
      const box = new Box(0, 0, 50, 50);
      expect(Matter.World.add).toHaveBeenCalledWith(world, box.body);
    });
  });

  describe('display', () => {
    it('should render using BaseClass display (push/translate/rotate/image/pop)', () => {
      const box = new Box(100, 200, 70, 70);
      box.body.position = { x: 100, y: 200 };
      box.body.angle = 0;

      box.display();

      expect(push).toHaveBeenCalled();
      expect(translate).toHaveBeenCalledWith(100, 200);
      expect(rotate).toHaveBeenCalledWith(0);
      expect(image).toHaveBeenCalledWith(box.image, 0, 0, 70, 70);
      expect(pop).toHaveBeenCalled();
    });
  });
});
