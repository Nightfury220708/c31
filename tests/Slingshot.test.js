require('../Slingshot');

describe('SlingShot', () => {
  let mockBodyA;

  beforeEach(() => {
    jest.clearAllMocks();
    mockBodyA = {
      position: { x: 200, y: 50 },
      angle: 0,
    };
  });

  describe('constructor', () => {
    it('should create a Matter.js constraint with given body and point', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });

      expect(Matter.Constraint.create).toHaveBeenCalledWith({
        bodyA: mockBodyA,
        pointB: { x: 200, y: 50 },
        stiffness: 0.04,
        length: 10,
      });
    });

    it('should add the constraint to the world', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      expect(Matter.World.add).toHaveBeenCalledWith(world, sling.sling);
    });

    it('should load all three slingshot images', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });

      expect(loadImage).toHaveBeenCalledWith('sprites/sling1.png');
      expect(loadImage).toHaveBeenCalledWith('sprites/sling2.png');
      expect(loadImage).toHaveBeenCalledWith('sprites/sling3.png');
    });

    it('should store pointB', () => {
      const pointB = { x: 200, y: 50 };
      const sling = new SlingShot(mockBodyA, pointB);
      expect(sling.pointB).toBe(pointB);
    });
  });

  describe('attach', () => {
    it('should set sling.bodyA to the given body', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      const newBody = { position: { x: 100, y: 100 } };

      sling.attach(newBody);

      expect(sling.sling.bodyA).toBe(newBody);
    });
  });

  describe('fly', () => {
    it('should set sling.bodyA to null (release the bird)', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });

      sling.fly();

      expect(sling.sling.bodyA).toBeNull();
    });
  });

  describe('display', () => {
    it('should always render sling1 and sling2 images', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      sling.sling.bodyA = null; // bird released

      sling.display();

      expect(image).toHaveBeenCalledWith(sling.sling1, 200, 20);
      expect(image).toHaveBeenCalledWith(sling.sling2, 170, 20);
    });

    it('should draw elastic lines when bird is attached and x < 220', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      sling.sling.bodyA = { position: { x: 180, y: 60 } };

      sling.display();

      expect(push).toHaveBeenCalled();
      expect(stroke).toHaveBeenCalledWith(48, 22, 8);
      expect(strokeWeight).toHaveBeenCalledWith(7);
      expect(line).toHaveBeenCalledTimes(2);
      expect(line).toHaveBeenCalledWith(160, 60, 190, 50);
      expect(line).toHaveBeenCalledWith(160, 60, 230, 47);
      expect(pop).toHaveBeenCalled();
    });

    it('should draw thinner elastic lines when bird x >= 220', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      sling.sling.bodyA = { position: { x: 250, y: 70 } };

      sling.display();

      expect(strokeWeight).toHaveBeenCalledWith(3);
      expect(line).toHaveBeenCalledWith(275, 70, 190, 50);
      expect(line).toHaveBeenCalledWith(275, 70, 230, 47);
    });

    it('should draw sling3 at bird position when x < 220', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      sling.sling.bodyA = { position: { x: 180, y: 60 } };

      sling.display();

      expect(image).toHaveBeenCalledWith(sling.sling3, 150, 50, 15, 30);
    });

    it('should draw sling3 at bird+25 position when x >= 220', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      sling.sling.bodyA = { position: { x: 250, y: 70 } };

      sling.display();

      expect(image).toHaveBeenCalledWith(sling.sling3, 275, 60, 15, 30);
    });

    it('should not draw elastic lines or sling3 when bodyA is null', () => {
      const sling = new SlingShot(mockBodyA, { x: 200, y: 50 });
      sling.sling.bodyA = null;

      line.mockClear();
      stroke.mockClear();
      strokeWeight.mockClear();

      sling.display();

      expect(line).not.toHaveBeenCalled();
      expect(stroke).not.toHaveBeenCalled();
      expect(strokeWeight).not.toHaveBeenCalled();
    });
  });
});
