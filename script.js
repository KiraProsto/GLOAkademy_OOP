function DomElement(selector, height, width, bg, fontSize) {
  this.selector = selector;
  this.height = height;
  this.width = width;
  this.bg = bg;
  this.fontSize = fontSize;
}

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

  element.textContent = 'Привет! Я создан с помощью DomElement.';
  document.body.append(element);
};

const block = new DomElement('.block', '100px', '300px', 'lightblue', '20px');
block.create();

const paragraph = new DomElement('#best', '80px', '300px', 'lightgreen', '18px');
paragraph.create();
