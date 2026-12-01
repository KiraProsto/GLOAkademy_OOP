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
    width: ${this.width};
    height: ${this.height};
    background: ${this.bg};
    font-size: ${this.fontSize};
  `;

  element.textContent = 'Любой текст';
  document.body.append(element);
};

const block = new DomElement('.block', '100px', '300px', 'lightblue', '24px');
block.create();
