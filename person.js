class Person {
  constructor(name) {
    this.name = name;
  }

  saymyname() {
    return `Olá, meu nome é ${this.name}!`;
  }
}

module.exports = { Person };
