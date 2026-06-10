require('../BaseClass');
require('../Log');

describe('Log', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create a rectangle body with width=20 and given height', () => {
      const log = new Log(810, 260, 300, Math.PI / 2);

      expect(Matter.Bodies.rectangle).toHaveBeenCalledWith(
        810, 260, 20, 300,
        { restitution: 0.8, friction: 1.0, density: 1.0 }
      );
    });

    it('should set the body angle via Matter.Body.setAngle', () => {
      const angle = Math.PI / 2;
      const log = new Log(810, 260, 300, angle);

      expect(Matter.Body.setAngle).toHaveBeenCalledWith(log.body, angle);
    });

    it('should load the wood2 sprite', () => {
      const log = new Log(0, 0, 100, 0);
      expect(loadImage).toHaveBeenCalledWith('sprites/wood2.png');
      expect(log.image).toEqual({ _path: 'sprites/wood2.png', _type: 'image' });
    });

    it('should work with negative angles', () => {
      const angle = -Math.PI / 7;
      const log = new Log(870, 120, 150, angle);

      expect(Matter.Body.setAngle).toHaveBeenCalledWith(log.body, angle);
    });

    it('should add the body to the world', () => {
      const log = new Log(100, 100, 200, 0);
      expect(Matter.World.add).toHaveBeenCalledWith(world, log.body);
    });
  });

  describe('display', () => {
    it('should render using inherited BaseClass display method', () => {
      const log = new Log(810, 260, 300, Math.PI / 2);
      log.body.position = { x: 810, y: 260 };
      log.body.angle = Math.PI / 2;

      log.display();

      expect(push).toHaveBeenCalled();
      expect(translate).toHaveBeenCalledWith(810, 260);
      expect(rotate).toHaveBeenCalledWith(Math.PI / 2);
      expect(image).toHaveBeenCalledWith(log.image, 0, 0, 20, 300);
      expect(pop).toHaveBeenCalled();
    });
  });
});
