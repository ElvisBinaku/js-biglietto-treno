let ticketPrice = 0.21;
let youngDiscount = 0.8;
let olderDiscount = 0.6;

let age = parseInt(prompt("quanti anni hai?"));
let distance = parseInt(prompt("quanti km dista dove vuoi andare?"));

let price = (distance*ticketPrice);


if (age < 18){
    price = (distance*ticketPrice)*youngDiscount
    } else if (age >= 65) {
    price = (distance*ticketPrice)*olderDiscount
    } else {
    price = (distance*ticketPrice)
    }
 console.log(`${price.toFixed(2)} € `)

