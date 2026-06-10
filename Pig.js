class Pig extends BaseClass {
  constructor(x, y){
    super(x,y,50,50);
    this.image = loadImage("sprites/enemy.png", function() {},
        function(err) {
            console.error("Failed to load image: sprites/enemy.png", err);
        }
    );
    this.Visiblity = 255;
    this.removed = false;
  }

 display(){
   if (this.removed && this.Visiblity <= 0) {
     return;
   }

   if(!this.removed && this.body.speed < 3){
    super.display();
   }
   else{
     if (!this.removed) {
       World.remove(world, this.body);
       this.removed = true;
     }
     push();
     this.Visiblity = this.Visiblity - 5;
     tint(255, Math.max(0, this.Visiblity));
     image(this.image, this.body.position.x, this.body.position.y, 50, 50);
     pop();
   }
   
 }

};
