var editingMode = { rect: 0, line: 1, ellipse: 2 };

function Pencil(ctx, drawing, canvas) {
	this.currEditingMode = editingMode.line;
	this.currLineWidth = 5;
	this.currColour = '#000000';
	this.currentShape = 0;

	// Liez ici les widgets à la classe pour modifier les attributs présents ci-dessus.
	document.getElementById('butRect').onclick = () => { this.currEditingMode = editingMode.rect };
	document.getElementById('butLine').onclick = () => { this.currEditingMode = editingMode.line };
	document.getElementById('butEllipse').onclick = () => { this.currEditingMode = editingMode.ellipse };
	document.getElementById('colour').onchange = (e) => { this.currColour = e.target.value };
	document.getElementById('spinnerWidth').onchange = (e) => { this.currLineWidth = e.target.value };

	new DnD(canvas, this);

	this.onInteractionStart = onInteractionStart
	this.onInteractionUpdate = onInteractionUpdate
	this.onInteractionEnd = onInteractionEnd

	// Implémentez ici les 3 fonctions onInteractionStart, onInteractionUpdate et onInteractionEnd
	function onInteractionStart(initPos) {
		if (this.currEditingMode === editingMode.rect) {
			this.currentShape = new Rectangle(initPos.x, initPos.y, 0, 0, this.currColour, this.currLineWidth);
			this.currentShape.paint(ctx)
		} else if (this.currEditingMode === editingMode.line) {
			this.currentShape = new Line(initPos.x, initPos.y, initPos.x, initPos.y, this.currColour, this.currLineWidth);
			this.currentShape.paint(ctx)
		} else if (this.currEditingMode === editingMode.ellipse) {
			this.currentShape = new Ellipse(initPos.x, initPos.y, 0, 0, this.currColour, this.currLineWidth);
			this.currentShape.paint(ctx)
		}
	}

	function onInteractionUpdate(pos) {
		if (this.currEditingMode === editingMode.rect) {
			this.currentShape.setFinalX(pos.x)
			this.currentShape.setFinalY(pos.y)
		} else if (this.currEditingMode === editingMode.line) {
			this.currentShape.setFinalX(pos.x)
			this.currentShape.setFinalY(pos.y)
		} else if (this.currEditingMode === editingMode.ellipse) {
			this.currentShape.setFinalX(pos.x)
			this.currentShape.setFinalY(pos.y)
		}

	}

	function onInteractionEnd() {
		drawing.addForm(this.currentShape)
		drawing.paint(ctx)
		drawing.updateShapeList()
		this.currentShape = 0
	}
};


