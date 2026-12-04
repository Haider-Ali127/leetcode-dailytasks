/**
 * @param {number} columnNumber
 * @return {string}
 */
function convertToTitle(columnNumber) {
  let result = "";

  while (columnNumber > 0) {
    columnNumber -= 1;
    const remainder = columnNumber % 26;
    result = String.fromCharCode(65 + remainder) + result;
    columnNumber = Math.floor(columnNumber / 26);
  }

  return result;
}