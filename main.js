

for (var i = 1; i <= 10; i++) {
    var nameUser = prompt('Введите имя пользователя ' + i)
    var oldUser = +prompt('Введите возвраст пользователя ' + i)
var info = {
    number: i,
    name: nameUser,
    old: oldUser,
}
console.log(`Пользователь ${info.number}
Имя ${info.name}
Возвраст ${info.old}`);
}


