require('../BaseClass');

describe('BaseClass', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create a Matter.js rectangle body with correct physics options', () => {
      const obj = new BaseClass(100, 200, 50, 60);

      expect(Matter.Bodies.rectangle).toHaveBeenCalledWith(
        100, 200, 50, 60,
        { restitution: 0.8, friction: 1.0, density: 1.0 }
      );
    });

    it('should add the body to the world', () => {
      const obj = new BaseClass(100, 200, 50, 60);
      expect(Matter.World.add).toHaveBeenCalledWith(world, obj.body);
    });

    it('should store width and height', () => {
      const obj = new BaseClass(10, 20, 30, 40);
      expect(obj.width).toBe(30);
      expect(obj.height).toBe(40);
    });

    it('should load a default base image', () => {
      const obj = new BaseClass(0, 0, 10, 10);
      expect(loadImage).toHaveBeenCalledWith('sprites/base.png');
      expect(obj.image).toEqual({ _path: 'sprites/base.png', _type: 'image' });
    });
  });

  describe('display', () => {
    it('should translate and rotate based on body position and angle', () => {
      const obj = new BaseClass(100, 200, 50, 60);
      obj.body.position = { x: 150, y: 250 };
      obj.body.angle = 0.5;

      obj.display();

      expect(push).toHaveBeenCalled();
      expect(translate).toHaveBeenCalledWith(150, 250);
      expect(rotate).toHaveBeenCalledWith(0.5);
      expect(imageMode).toHaveBeenCalledWith(CENTER);
      expect(image).toHaveBeenCalledWith(obj.image, 0, 0, 50, 60);
      expect(pop).toHaveBeenCalled();
    });

    it('should use image dimensions matching width and height', () => {
      const obj = new BaseClass(0, 0, 70, 80);
      obj.display();
      expect(image).toHaveBeenCalledWith(obj.image, 0, 0, 70, 80);
    });
  });
});
