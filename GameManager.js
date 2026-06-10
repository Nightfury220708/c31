class GameManager {
    constructor() {
        this.objects = [];
    }

    add(obj) {
        this.objects.push(obj);
        return obj;
    }

    displayAll() {
        for(var i = 0; i < this.objects.length; i++){
            this.objects[i].display();
        }
    }
}
