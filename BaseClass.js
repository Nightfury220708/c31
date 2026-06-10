class BaseClass{
    constructor(x, y, width, height, angle) {
        if (typeof x !== 'number' || typeof y !== 'number') {
            console.error("BaseClass: x and y must be numbers, got", x, y);
        }
        if (typeof width !== 'number' || typeof height !== 'number' || width <= 0 || height <= 0) {
            console.error("BaseClass: width and height must be positive numbers, got", width, height);
        }

        var options = {
            'restitution':0.8,
            'friction':1.0,
            'density':1.0
        }
        this.body = Bodies.rectangle(x, y, width, height, options);

        if (typeof angle === 'number') {
            Matter.Body.setAngle(this.body, angle);
        }

        this.width = width;
        this.height = height;
        this.image = loadImage("sprites/base.png", function() {},
            function(err) {
                console.error("Failed to load image: sprites/base.png", err);
            }
        );
        World.add(world, this.body);
      }
      display(){
        var pos = this.body.position;
        if (!pos) {
            console.error("BaseClass.display: body position is undefined");
            return;
        }
        var angle = this.body.angle;
        push();
        translate(pos.x, pos.y);
        rotate(angle);
        imageMode(CENTER);
        image(this.image, 0, 0, this.width, this.height);
        pop();
      }
}
