let fruits = ["apple", "banana", "kiwi", "orange"]

console.log(fruits);
alert(`Arryni uzunligi ${fruits.length}`)

let sovolJala = confirm('arrayingizdan 1 ta sini chopamizmi')

if (sovolJala == true) {
    let chopish = fruits.shift()
    alert(`arrayingizda ${fruits.length} ta element`)
    console.log(chopish);
    
    
}
else{
    alert(fruits.length)
    console.log(fruits);
    
}