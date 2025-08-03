export default class Person {
    constructor(name) {
        this.name = name
    }

    sayHello(name) {
        console.log(`heloo ${name}, my name is ${this.name}`)
    }
}