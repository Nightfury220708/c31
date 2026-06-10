require('../BaseClass');
require('../Pig');

describe('Pig', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create a 50x50 body at given position', () => {
      const pig = new Pig(810, 350);

      expect(Matter.Bodies.rectangle).toHaveBeenCalledWith(
        810, 350, 50, 50,
        { restitution: 0.8, friction: 1.0, density: 1.0 }
      );
    });

    it('should load the enemy sprite', () => {
      const pig = new Pig(810, 350);
      expect(loadImage).toHaveBeenCalledWith('sprites/enemy.png');
    });

    it('should initialize Visiblity to 255', () => {
      const pig = new Pig(100, 100);
      expect(pig.Visiblity).toBe(255);
    });
  });

  describe('display', () => {
    it('should call super.display when speed < 3 (pig is stable)', () => {
      const pig = new Pig(810, 350);
      pig.body.speed = 1;
      pig.body.position = { x: 810, y: 350 };
      pig.body.angle = 0;

      pig.display();

      // BaseClass.display uses push/translate/rotate/image/pop
      expect(push).toHaveBeenCalled();
      expect(translate).toHaveBeenCalledWith(810, 350);
      expect(pop).toHaveBeenCalled();
    });

    it('should remove body from world when speed >= 3 (pig is hit)', () => {
      const pig = new Pig(810, 350);
      pig.body.speed = 5;
      pig.body.position = { x: 810, y: 350 };

      pig.display();

      expect(Matter.World.remove).toHaveBeenCalledWith(world, pig.body);
    });

    it('should decrease Visiblity by 5 when pig is hit', () => {
      const pig = new Pig(810, 350);
      pig.body.speed = 5;
      pig.body.position = { x: 810, y: 350 };

      pig.display();

      expect(pig.Visiblity).toBe(250);
    });

    it('should apply tint with decreasing Visiblity for fade effect', () => {
      const pig = new Pig(810, 350);
      pig.body.speed = 10;
      pig.body.position = { x: 100, y: 200 };

      pig.display();

      expect(push).toHaveBeenCalled();
      expect(tint).toHaveBeenCalledWith(255, 250);
      expect(image).toHaveBeenCalledWith(pig.image, 100, 200, 50, 50);
      expect(pop).toHaveBeenCalled();
    });

    it('should continue fading across multiple display calls when hit', () => {
      const pig = new Pig(810, 350);
      pig.body.speed = 5;
      pig.body.position = { x: 100, y: 100 };

      pig.display();
      expect(pig.Visiblity).toBe(250);

      pig.display();
      expect(pig.Visiblity).toBe(245);

      pig.display();
      expect(pig.Visiblity).toBe(240);
    });

    it('should not call World.remove when speed is exactly 3', () => {
      const pig = new Pig(100, 100);
      pig.body.speed = 3;
      pig.body.position = { x: 100, y: 100 };

      pig.display();

      expect(Matter.World.remove).toHaveBeenCalledWith(world, pig.body);
    });

    it('should call super.display (not fade) when speed is just below 3', () => {
      const pig = new Pig(100, 100);
      pig.body.speed = 2.9;
      pig.body.position = { x: 100, y: 100 };
      pig.body.angle = 0;

      pig.display();

      expect(Matter.World.remove).not.toHaveBeenCalled();
      expect(pig.Visiblity).toBe(255); // unchanged
    });
  });
});
