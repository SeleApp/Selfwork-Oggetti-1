let person = {  
    name: "Alessandro",
    cognome: "Favero",
    age: 29,
    presentarsi: function() {
        console.log(`Ciao, mi chiamo ${this.name} ${this.cognome} e ho ${this.age} anni.`);
    }
};
person.presentarsi();
