const array1 = [1, 2, 3, 4, 5];
const array2 = [2, 4, 6, 8];
function prosesNumber(arr) {
  let findGanjil = arr.find((value) => value % 2 !== 0);
  // console.log(findGanjil)
  let num = 0;
  if (findGanjil !== undefined) {
    for (let i = 0; i < arr.length; i++) {
      num += arr[i];
    }
    console.log(num);
  } else {
    num++;
    num * 1;
    console.log(num);
  }
}
prosesNumber(array1);
prosesNumber(array2);
