class SlingShot{
    constructor(bodyA, pointB){
        if (!bodyA) {
            console.error("SlingShot: bodyA is required");
        }
        if (!pointB || typeof pointB.x !== 'number' || typeof pointB.y !== 'number') {
            console.error("SlingShot: pointB must be an object with numeric x and y");
        }
        var options = {
            bodyA: bodyA,
            pointB: pointB,
            stiffness: 0.04,
            length: 10
        }
        this.sling1 = loadImage('sprites/sling1.png', function() {},
            function(err) {
                console.error("Failed to load image: sprites/sling1.png", err);
            }
        );
        this.sling2 = loadImage('sprites/sling2.png', function() {},
            function(err) {
                console.error("Failed to load image: sprites/sling2.png", err);
            }
        );
        this.sling3 = loadImage('sprites/sling3.png', function() {},
            function(err) {
                console.error("Failed to load image: sprites/sling3.png", err);
            }
        );
        this.pointB = pointB;
        this.sling = Constraint.create(options);
        World.add(world, this.sling);
    }
    attach(body){
        if (!body) {
            console.error("SlingShot.attach: body is required");
            return;
        }
        this.sling.bodyA = body;
    }
    
    fly(){
        if (!this.sling.bodyA) {
            console.warn("SlingShot.fly: no body attached, ignoring");
            return;
        }
        this.sling.bodyA = null;
    }

    display(){
        image(this.sling1,200,20);
        image(this.sling2,170,20);
        if(this.sling.bodyA){
            var pointA = this.sling.bodyA.position;
            var pointB = this.pointB;
            push();
            
            stroke(48,22,8);
            if(pointA.x < 220) {
                strokeWeight(7);
                line(pointA.x - 20, pointA.y, pointB.x -10, pointB.y);
                line(pointA.x - 20, pointA.y, pointB.x + 30, pointB.y - 3);
                image(this.sling3,pointA.x -30, pointA.y -10,15,30);
            }
            else{
                strokeWeight(3);
                line(pointA.x + 25, pointA.y, pointB.x -10, pointB.y);
                line(pointA.x + 25, pointA.y, pointB.x + 30, pointB.y - 3);
                image(this.sling3,pointA.x + 25, pointA.y -10,15,30);
            }
           
            
            pop();
        }
    }
    
}
