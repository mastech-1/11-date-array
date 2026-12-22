/*
Необходимо написать функцию, которая бы удаляла бы 
из массива все строки, которые нельзя перевести 
в дату (можно: 10-02-2022 и 11/12/2023) 
и возвращала новый массив вида:
[‘10-02-2022’, ‘12-11-2023’]
*/
const massParser = ['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023'];

function filter(str) {
    let massFromStr = str.split('');
    if (massFromStr.length !== 10) {
        return null;
    }
    if (massFromStr[2] === '-') {
        massFromStr = str.split('-');
        if ((massFromStr[0] > 0 && massFromStr[0] <= 31) 
            && (massFromStr[1] > 0 && massFromStr[1] <= 12)) {
        return massFromStr[0] + '-' + massFromStr[1] + '-' + massFromStr[2];
        }
    }
    if (massFromStr[2] === '/') {
        massFromStr = str.split('/');
        if ((massFromStr[1] > 0 && massFromStr[1] <= 31) 
            && (massFromStr[0] > 0 && massFromStr[0] <= 12)) {
        return massFromStr[1] + '-' + massFromStr[0] + '-' + massFromStr[2];
        }
    }
    return null;
}

const filterMass = massParser.filter((opiration) => {
    return filter(opiration) !== null;
}).map((transaction) => filter(transaction));

console.log(filterMass);
