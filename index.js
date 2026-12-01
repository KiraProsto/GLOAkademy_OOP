const DomElement = function (selector, height, width, bg, fontSize) {
  this.selector = selector;
  this.height = height;
  this.width = width;
  this.bg = bg;
  this.fontSize = fontSize;
};

DomElement.prototype.create = function () {
  const name = this.selector.slice(1);
  let element;

  if (this.selector.startsWith('.')) {
    element = document.createElement('div');
    element.className = name;
  } else if (this.selector.startsWith('#')) {
    element = document.createElement('p');
    element.id = name;
  } else {
    return;
  }

  element.style.cssText = `
    height: ${this.height};
    width: ${this.width};
    background: ${this.bg};
    font-size: ${this.fontSize};
  `;

  element.textContent = 'Любой текст.';
  document.body.append(element);
  return element;
};

document.addEventListener('DOMContentLoaded', function () {
  const square = new DomElement(
    '.square',
    '100px',
    '100px',
    'lightgreen',
    '15px',
  );

  const element = square.create();

  let x = 0;
  let y = 0;

  element.style.position = 'absolute';
  element.style.left = '0px';
  element.style.top = '0px';

  document.addEventListener('keydown', function (event) {
    switch (event.key) {
      case 'ArrowUp':
        y -= 10;
        break;
      case 'ArrowDown':
        y += 10;
        break;
      case 'ArrowLeft':
        x -= 10;
        break;
      case 'ArrowRight':
        x += 10;
        break;
      default:
        return;
    }

    event.preventDefault();
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
  });
});
