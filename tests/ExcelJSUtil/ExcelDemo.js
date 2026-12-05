const ExcelJs = require('exceljs');
async function writeExcelTest(searchText, replaceText,change, filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const workSheet = workbook.getWorksheet('Sheet1');
    const output=await readExcelTest(workSheet, searchText);
    const cell = workSheet.getCell(output.row, output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile("C:/Users/Alekhya/Desktop/SDET Interview kit/download.xlsx");
}
async function readExcelTest(workSheet, searchText) {
    let output = { row: 1, column: 1 };
    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });
    return output;
}
writeExcelTest("Alooo",511,{rowChange:0,colChange:}, "C:/Users/Alekhya/Desktop/SDET Interview kit/download.xlsx");