class Ground {
    constructor(x,y,width,height) {
      if (typeof x !== 'number' || typeof y !== 'number') {
          console.error("Ground: x and y must be numbers, got", x, y);
      }
      if (typeof width !== 'number' || typeof height !== 'number' || width <= 0 || height <= 0) {
          console.error("Ground: width and height must be positive numbers, got", width, height);
      }

      var options = {
          isStatic: true
      }
      this.body = Bodies.rectangle(x,y,width,height,options);
      this.width = width;
      this.height = height;
      World.add(world, this.body);
    }
    display(){
      var pos = this.body.position;
      if (!pos) {
          console.error("Ground.display: body position is undefined");
          return;
      }
      rectMode(CENTER);
      fill("brown");
      rect(pos.x, pos.y, this.width, this.height);
    }
  };
