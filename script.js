// name start
let arr = [];

for (let i = 0; i < Infinity; i++) {
    let arrAdd = prompt("Введите команду");
    arrAdd = arrAdd.split(", ");

    if (arrAdd[0] == "add") {
        arr.push(arrAdd[1]);
        console.log(`Добавлен элемент: ${arrAdd[1]}`);

    } else if (arrAdd[0] == "del") {
        for (let x = 0; x < arr.length; x++) {
            if (arr[x] === arrAdd[1]) {
                arr.splice(x, 1);
                console.log(`Удален элемент: ${arrAdd[1]}`);
                deleted = true;
                break;
            }
        }

    } else if (arrAdd[0] == "stop") {
        alert("Cписок в консоли");
        break;
    }
}
console.log(`Список: ${arr}`);

// name end

// numbers strat
let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

let even = [];
let odd = [];

for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
        even.push(array[i]);
    } else {
        odd.push(array[i]);
    }
}

console.log("Четные числа:", even);
console.log("Нечетные числа:", odd);
// numbers end