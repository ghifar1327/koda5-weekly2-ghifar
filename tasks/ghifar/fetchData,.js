const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      setTimeout(() => {
        resolve("Data berhasil disimpan");
      }, 3e3);
    } else {
      reject("Gagal mengambil data");
    }
  });
};

fetchData("")
  .then((res) => console.log(res))
  .catch((error) => console.log(error));

const getData = async ()=>{
    try{
        const respons = await fetchData('test')
        console.log(respons)
    }catch(error){
        console.log(error)
    }
}
getData()

/**
 * then-catch adalah metode dari Promise yang lebih lama di mana then() digunakan untuk menangani hasil jika Promise berhasil dan catch() untuk menangani kesalahan jika Promise gagal. 
 * async-await adalah cara modern untuk menulis kode asynchronous yang terlihat seperti kode synchronous, membuatnya lebih mudah dibaca dan dipelihara, menggunakan kata kunci async untuk menandai fungsi dan await untuk menunggu Promise selesai.
 */