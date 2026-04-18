// Zadanie 1
alert("It's muffin time!");

// Zadanie 2
let a = 10;
let b = 20;
let c = 23.2;

let suma = a + b + c;
let roznica = a - b - c;
let iloczyn = a * b * c;
let iloraz = a / b;

console.log(suma, roznica, iloczyn, iloraz);
alert("Wynik dodawania: " + suma);
document.getElementById("zadanie2_wynik").innerHTML = "Suma: " + suma;

// Zadanie 3
for (let i = 0; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log("Parzysta: " + i);
    }
}

for (let i = 0; i <= 100; i += 5) {
    document.getElementById("zadanie3b_kontener").innerHTML += i + " ";
}

let podzielne13 = "";
for (let i = 0; i <= 100; i++) {
    if (i % 13 === 0) {
        podzielne13 += i + " ";
    }
}
alert("Liczby podzielne przez 13: " + podzielne13);

// Zadanie 4
function zadanie4_pole(bokA, bokB, bokC) {
    let p = (bokA + bokB + bokC) / 2;
    let wynik = Math.sqrt(p * (p - bokA) * (p - bokB) * (p - bokC));
    return wynik;
}
console.log("Pole trojkata: " + zadanie4_pole(3, 4, 5));

// Zadanie 5
let imie = prompt("Jak masz na imie?");
alert("Witaj " + imie);

// Zadanie 6
let liczba1 = parseInt(prompt("Podaj liczbe calkowita 1:"));
let liczba2 = parseInt(prompt("Podaj liczbe calkowita 2:"));
document.write("Zadanie 6: " + liczba1 + " + " + liczba2 + " = " + (liczba1 + liczba2));

// Zadanie 7
let n1 = parseFloat(prompt("Liczba 1:"));
let n2 = parseFloat(prompt("Liczba 2:"));
let n3 = parseFloat(prompt("Liczba 3:"));
console.log("Najwieksza: " + Math.max(n1, n2, n3));

// Zadanie 8
function zadanie8_nsd(x, y) {
    while (x !== y) {
        if (x > y) x -= y;
        else y -= x;
    }
    return x;
}
console.log("NSD: " + zadanie8_nsd(24, 18));

// Zadanie 9 i 11
let zadanie9_losowa = Math.floor(Math.random() * 101);
let zadanie9_proby = 0;

function zadanie9_graj() {
    let strzal = parseInt(document.getElementById("zadanie9_input").value);
    zadanie9_proby++;
    let info = document.getElementById("zadanie9_info");

    if (strzal < zadanie9_losowa) {
        info.innerHTML = "Moja liczba jest wieksza!";
    } else if (strzal > zadanie9_losowa) {
        info.innerHTML = "Moja liczba jest mniejsza!";
    } else {
        alert("Gratulacje! Proby: " + zadanie9_proby);
        location.reload();
    }
}

// Zadanie 10
function zadanie10_czas() {
    let teraz = new Date();
    document.getElementById("zadanie10_zegar").innerHTML = teraz.toLocaleTimeString();
    setTimeout(zadanie10_czas, 1000);
}
zadanie10_czas();