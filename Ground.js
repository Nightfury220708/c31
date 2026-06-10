class Ground extends BaseClass {
    constructor(x, y, width, height) {
      super(x, y, width, height, { isStatic: true });
    }
    display(){
      var pos = this.body.position;
      rectMode(CENTER);
      fill("brown");
      rect(pos.x, pos.y, this.width, this.height);
    }
  };
