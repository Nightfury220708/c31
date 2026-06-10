class Box extends BaseClass {
  constructor(x, y, width, height){
    super(x,y,width,height);
    this.image = loadImage("sprites/wood1.png", function() {},
        function(err) {
            console.error("Failed to load image: sprites/wood1.png", err);
        }
    );
  }

};
