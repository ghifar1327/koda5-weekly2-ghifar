const array1 = [1, 2, 3, 4, 5];
const array2 = [2, 4, 6, 8];
function prosesNumber(arr) {
  const ganjil = arr.filter((num) => num % 2 === 1);
  //   console.log(ganjil);
  let num = 1;
  if (ganjil !== undefined) {
    for (let i = 0; i < ganjil.length; i++) {
      num = num * ganjil[i];
    }
  }
  console.log(num);
}
prosesNumber(array1);
prosesNumber(array2);
