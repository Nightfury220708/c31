require('../BaseClass');
require('../Bird');

describe('Bird', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('should create a 50x50 body at given position', () => {
      const bird = new Bird(200, 50);

      expect(Matter.Bodies.rectangle).toHaveBeenCalledWith(
        200, 50, 50, 50,
        { restitution: 0.8, friction: 1.0, density: 1.0 }
      );
    });

    it('should load bird and smoke images', () => {
      const bird = new Bird(200, 50);
      expect(loadImage).toHaveBeenCalledWith('sprites/bird.png');
      expect(loadImage).toHaveBeenCalledWith('sprites/smoke.png');
    });

    it('should initialize an empty trajectory array', () => {
      const bird = new Bird(200, 50);
      expect(bird.trajectory).toEqual([]);
    });
  });

  describe('display', () => {
    it('should call super.display (inherited from BaseClass)', () => {
      const bird = new Bird(200, 50);
      bird.body.position = { x: 200, y: 50 };
      bird.body.angle = 0;
      bird.body.velocity = { x: 0, y: 0 };

      bird.display();

      expect(push).toHaveBeenCalled();
      expect(translate).toHaveBeenCalledWith(200, 50);
      expect(pop).toHaveBeenCalled();
    });

    it('should NOT add to trajectory when velocity.x <= 10', () => {
      const bird = new Bird(200, 50);
      bird.body.velocity = { x: 5, y: 0 };
      bird.body.position = { x: 300, y: 100 };
      bird.body.angle = 0;

      bird.display();

      expect(bird.trajectory).toEqual([]);
    });

    it('should NOT add to trajectory when position.x <= 200', () => {
      const bird = new Bird(200, 50);
      bird.body.velocity = { x: 15, y: 0 };
      bird.body.position = { x: 150, y: 100 };
      bird.body.angle = 0;

      bird.display();

      expect(bird.trajectory).toEqual([]);
    });

    it('should add to trajectory when velocity.x > 10 AND position.x > 200', () => {
      const bird = new Bird(200, 50);
      bird.body.velocity = { x: 15, y: 0 };
      bird.body.position = { x: 300, y: 100 };
      bird.body.angle = 0;

      bird.display();

      expect(bird.trajectory).toEqual([[300, 100]]);
    });

    it('should accumulate trajectory points across multiple display calls', () => {
      const bird = new Bird(200, 50);
      bird.body.angle = 0;

      bird.body.velocity = { x: 15, y: 0 };
      bird.body.position = { x: 300, y: 100 };
      bird.display();

      bird.body.position = { x: 400, y: 120 };
      bird.display();

      bird.body.position = { x: 500, y: 140 };
      bird.display();

      expect(bird.trajectory).toEqual([
        [300, 100],
        [400, 120],
        [500, 140],
      ]);
    });

    it('should draw smoke images for each trajectory point', () => {
      const bird = new Bird(200, 50);
      bird.body.angle = 0;

      // First call adds a trajectory point
      bird.body.velocity = { x: 15, y: 0 };
      bird.body.position = { x: 300, y: 100 };
      bird.display();

      // Reset mocks to check second display call
      image.mockClear();

      bird.body.position = { x: 400, y: 120 };
      bird.display();

      // Should draw: BaseClass image (bird) + 2 smoke images (for 2 trajectory points)
      expect(image).toHaveBeenCalledTimes(3);
    });

    it('should not track trajectory at the velocity boundary (velocity.x = 10)', () => {
      const bird = new Bird(200, 50);
      bird.body.velocity = { x: 10, y: 0 };
      bird.body.position = { x: 300, y: 100 };
      bird.body.angle = 0;

      bird.display();

      expect(bird.trajectory).toEqual([]);
    });
  });
});
