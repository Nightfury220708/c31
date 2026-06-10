class Log extends BaseClass{
  constructor(x,y,height,angle){
    if (typeof angle !== 'number') {
        console.error("Log: angle must be a number, got", angle);
    }
    super(x,y,20,height,angle);
    this.image = loadImage("sprites/wood2.png", function() {},
        function(err) {
            console.error("Failed to load image: sprites/wood2.png", err);
        }
    );
  }
}
