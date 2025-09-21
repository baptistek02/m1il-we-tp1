
// La création d'un Dnd requière un canvas et un interacteur.
// L'interacteur viendra dans un second temps donc ne vous en souciez pas au départ.
function DnD(canvas, interactor) {
	// Définir ici les attributs de la 'classe'
  var initPos = {x:0, y:0};
  var finalePos = {x:0, y:0};
  var isPressed = false;

  this.pressed = pressed
  this.moved = moved
  this.released = released

	// Developper les 3 fonctions gérant les événements
  function pressed(evt) {
    isPressed = true;
    initPos = getMousePosition(canvas, evt);
    interactor.onInteractionStart(initPos);
  }

  function moved(evt) {
    if (isPressed) {
      interactor.onInteractionUpdate(getMousePosition(canvas, evt));
    }

  }

  function released(evt) {
    isPressed = false;
    finalePos = getMousePosition(canvas, evt)
    interactor.onInteractionEnd(finalePos);
  }

	// Associer les fonctions précédentes aux évènements du canvas.
  canvas.addEventListener('mousedown', this.pressed, false);
  canvas.addEventListener('mousemove', this.moved, false);
  canvas.addEventListener('mouseup', this.released, false);
};


// Place le point de l'événement evt relativement à la position du canvas.
function getMousePosition(canvas, evt) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: evt.clientX - rect.left,
    y: evt.clientY - rect.top
  };
};



