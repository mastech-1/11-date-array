/*
Необходимо написать функцию, которая бы удаляла бы 
из массива все строки, которые нельзя перевести 
в дату (можно: 10-02-2022 и 11/12/2023) 
и возвращала новый массив вида:
[‘10-02-2022’, ‘12-11-2023’]
*/
const massStr = ['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023'];

function dateTrue(str) {
    const mass = str.split('');
    if (mass.length === 10) {
        mass[2] = '-';
        mass[5] = '-';
        const number1 = Number(mass[0] + mass[1] + '');
        const number2 = Number(mass[3] + mass[4] + '');
        if (((number1 > 0 && number1 <= 12) && (number2 > 0 && number2 <= 31)) || 
        ((number2 > 0 && number2 <= 12) && (number1 > 0 && number1 <= 31))) {
            return mass.join('');
        }
    }
    return 'delete';
}

function filterDate(mass) {
    return mass.filter((operation) => {
        return dateTrue(operation) !== 'delete';
    });
}

console.log(filterDate(massStr));