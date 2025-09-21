
// Implémenter ici les 4 classes du modèle.
// N'oubliez pas l'héritage !

class Form {
    constructor(color, thickness) {
        this.color = color;
        this.thickness = thickness;
    }
}

class Drawing {
    constructor() {
        this.forms = [];
    }
    getForms() {
        return this.forms;
    }
    addForm(form) {
        this.forms.push(form);
    }
}

class Rectangle extends Form {
    constructor(x, y, width, height, color, thickness) {
        super(color, thickness);
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    getInitX() {
        return this.x;
    }

    getInitY() {
        return this.y;
    }

    getFinalY() {
        return this.y + this.height;
    }

    getFinalX() {
        return this.x + this.width;
    }

    setFinalX(x) {
        this.width = x - this.x;
    }

    setFinalY(y) {  
        this.height = y - this.y;
    }

}

class Line extends Form {
    constructor(x1, y1, x2, y2, color, thickness) {
        super(color, thickness);
        this.x1 = x1;
        this.x2 = x2;
        this.y1 = y1;
        this.y2 = y2;
    }

    getInitX() {
        return this.x1;
    }
    getInitY() {
        return this.y1;
    }
    getFinalX() {
        return this.x2;
    }
    getFinalY() {
        return this.y2;
    }
    setFinalX(x) {
        this.x2 = x;
    }
    setFinalY(y) {
        this.y2 = y;
    }

}

class Ellipse extends Form {
    constructor(x, y, radiusX, radiusY, color, thickness) {
        super(color, thickness);
        this.x = x;
        this.y = y;
        this.radiusX = radiusX;
        this.radiusY = radiusY;
    }
    getInitX() {
        return this.x;
    }
    getInitY() {
        return this.y;
    }
    getFinalX() {
        return this.x + this.radiusX;
    }
    getFinalY() {
        return this.y + this.radiusY;
    }
    setFinalX(x) {
        this.radiusX = x - this.x;
    }
    setFinalY(y) {
        this.radiusY = y - this.y;
    }  
}