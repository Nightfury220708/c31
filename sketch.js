const Engine = Matter.Engine;
const World= Matter.World;
const Bodies = Matter.Bodies;
const Constraint = Matter.Constraint;

var engine, world;
var backgroundImg;
var bird, slingshot;
var gameManager;

var gameState = "onSling";

function preload() {
    backgroundImg = loadImage("sprites/bg.png");
}

function setup(){
    var canvas = createCanvas(1200,400);
    engine = Engine.create();
    world = engine.world;

    gameManager = new GameManager();

    var ground = new Ground(600,height,1200,20);
    var platform = new Ground(150, 305, 300, 170);

    var box1 = new Box(700,320,70,70);
    var box2 = new Box(920,320,70,70);
    var pig1 = new Pig(810, 350);
    var log1 = new Log(810,260,300, PI/2);

    var box3 = new Box(700,240,70,70);
    var box4 = new Box(920,240,70,70);
    var pig3 = new Pig(810, 220);
    var log3 = new Log(810,180,300, PI/2);

    var box5 = new Box(810,160,70,70);
    var log4 = new Log(760,120,150, PI/7);
    var log5 = new Log(870,120,150, -PI/7);

    bird = new Bird(200,50);
    slingshot = new SlingShot(bird.body,{x:200, y:50});

    // Register in display order (matches original draw sequence)
    gameManager.add(box1);
    gameManager.add(box2);
    gameManager.add(ground);
    gameManager.add(pig1);
    gameManager.add(log1);

    gameManager.add(box3);
    gameManager.add(box4);
    gameManager.add(pig3);
    gameManager.add(log3);

    gameManager.add(box5);
    gameManager.add(log4);
    gameManager.add(log5);

    gameManager.add(bird);
    gameManager.add(platform);
    gameManager.add(slingshot);
}

function draw(){
    background(backgroundImg);
    Engine.update(engine);

    gameManager.displayAll();
}

function mouseDragged(){
    if (gameState!=="launched"){
        Matter.Body.setPosition(bird.body, {x: mouseX , y: mouseY});
    }
}


function mouseReleased(){
    slingshot.fly();
    gameState = "launched";
}

function keyPressed(){
    if(keyCode === 32){
       // slingshot.attach(bird.body);
    }
}
