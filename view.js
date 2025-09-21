// Implémenter ici les fonctions paint à ajouter dans chacune des classes du modèle.
Form.prototype.paint = function(ctx) {
  ctx.strokeStyle = this.color;
  ctx.lineWidth = this.thickness;
}

Rectangle.prototype.paint = function(ctx) {
  Form.prototype.paint.call(this, ctx);
  ctx.beginPath();
  ctx.rect(this.getInitX(), this.getInitY(),this.width, this.height);
  ctx.stroke();
};

Line.prototype.paint = function(ctx) {
  Form.prototype.paint.call(this, ctx);
  ctx.beginPath();
  ctx.moveTo(this.getInitX(), this.getInitY());
  ctx.lineTo(this.getFinalX(), this.getFinalY());
  ctx.stroke();
};

Ellipse.prototype.paint = function(ctx) {
  Form.prototype.paint.call(this, ctx);
  ctx.beginPath();
  ctx.ellipse(
    this.x + this.radiusX / 2,
    this.y + this.radiusY / 2,
    Math.abs(this.radiusX) / 2,
    Math.abs(this.radiusY) / 2,
    0, 0, 2 * Math.PI
  );
  ctx.stroke();
};

Drawing.prototype.paint = function(ctx) {
  ctx.fillStyle = '#F0F0F0'; // set canvas' background color
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  this.getForms().forEach(function (eltDuTableau) {
    eltDuTableau.paint(ctx);
  });
};

Drawing.prototype.updateShapeList = function() {
  let list = document.getElementById("shapeList");
  list.innerHTML = ""; 
  this.getForms().forEach(function (eltDuTableau, index) {

    let listItem = document.createElement("li");
    listItem.textContent = `Forme ${index + 1}: ${eltDuTableau.constructor.name}`;
    list.appendChild(listItem);

    let removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "btn btn-default";
    removeButton.innerHTML = '<span class="glyphicon glyphicon-remove-sign"></span>';
    removeButton.style.marginLeft = "10px"; 
    removeButton.onclick = function() {
      list.removeChild(listItem);
      drawing.forms.splice(index, 1);
      drawing.paint(ctx);
      drawing.updateShapeList();
    };
    listItem.appendChild(removeButton);

  });
}

