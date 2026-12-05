const ExcelJs = require('exceljs');
const { test, expect } = require('@playwright/test');
async function writeExcelTest(searchText, replaceText, change, filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const workSheet = workbook.getWorksheet('Sheet1');
    const output = await readExcelTest(workSheet, searchText);
    const cell = workSheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile("C:/Users/Alekhya/Downloads/download.xlsx");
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


test('dowload and update a file', async ({ page }) => {
    const textSearch = 'Mango';
    const updatedText = '511'
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    await downloadPromise;
    const download = await downloadPromise;
    const filePath = "C:/Users/Alekhya/Downloads/download.xlsx";
    await download.saveAs(filePath);
    console.log("Downloaded file:", filePath);
    await writeExcelTest(textSearch, updatedText, { rowChange: 1, colChange: 2 },filePath);
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:/Users/Alekhya/Downloads/download.xlsx");
    //const textLocator=await page.locator(textSearch);
    const desiredText = await page.getByRole('row').filter({ hasText: textSearch });
    await expect(desiredText.locator("#cell-4-undefined")).toContainText(updatedText);
    //await page.pause();
})