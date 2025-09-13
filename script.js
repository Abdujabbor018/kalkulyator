let birinchison = Number(prompt ("Birinchi son kiriting"))
let ikkinchison = Number(prompt ("Ikkinchi son kiriting"))

let text = confirm(`Agar 'OK' knopkasini siz kiritgan sonlar bir biriga qo'shiladi
Agar 'OTMENA' knopkasini bossangiz siz kiritgan raqamlar bir biridan ayriladi`) 
if (text == true){
alert(`${birinchison} + ${ikkinchison} = ${birinchison+ikkinchison}`)
}
else{
    if(birinchison < ikkinchison){
        alert(`${birinchison} soni ${ikkinchison} sonidan kichik bo'lgani uchun ayirish amali bajarilmadi`)
    }
    else{
        alert(`${birinchison} - ${ikkinchison} = ${birinchison - ikkinchison}`)
    }
}


