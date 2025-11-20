
//let text = "Hello";   
//let num = 10;         
//let empty;            

//console.log(empty);                    //Dz:1
//console.log(false);           
//console.log(true);            
//console.log(typeof num);      
//console.log(typeof text);     




//var a  = prompt("Введите сумму покупки");
//a = Number(a);

//if (isNaN(a) || a < 0) {
   //console.log("Ошибка");
//} else {
  //  var b = 0;
    //if (a >= 100 && a <= 500) {
      //  b = 5;
   // } else if (a > 500 && a <= 1000) {            //dz:2
     //   b = 10;
   // } else if (a > 1000) {` x`
     //   b = 15;
    //}

    //var c = a - (a * b / 100);

    //c = c.toFixed(2);

    //console.log(`Сумма покупки: $${a}`);
    //console.log(`Скидка: ${b}%`);
    //console.log(`Итого к оплате: $${c}`);
//}

//var userName = "Jhon"
//var age = 27
//var email = "email@email.com"
//var isStudent = false


//var user = {
    //name: "Jhon",
    //age: 27,
   // email: "email@email.com",
    //isStudent: false,
    //location: {
       // country: " other",
       // city: " other city",
   // },   
//}   
//var products = [ "Keyboard","Mouse", "Monitor", "Headphones"]
//console.log(products);

//console.log(products["2"]);
const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук",  price: 50000, quantity: 1 },
      { name: "Мышь",     price: 1500,  quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол",   price: 1000,  quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500,  quantity: 1 },
      { name: "Монитор",    price: 12000, quantity: 1 }
    ]
  }
];


orders.forEach(order => {
  let orderTotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  console.log(`Заказ #${order.id}, клиент: ${order.customer}, сумма: ${orderTotal} сом`);
});

let totalIncome = orders.reduce((total, order) => {
  return total + order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}, 0);
console.log(`Общий доход магазина: ${totalIncome} сом`);

let richestCustomer = orders.map(order => ({
  customer: order.customer,
  total: order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}))
.sort((a, b) => b.total - a.total)[0];
console.log(`Самый дорогой заказ сделал: ${richestCustomer.customer}, сумма: ${richestCustomer.total} сом`);

let products = {};
orders.forEach(order => {
  order.items.forEach(item => {
    if (!products[item.name]) {
      products[item.name] = 0;
    }
    products[item.name] += item.quantity;
  });
});
console.log("Список проданных товаров:", products);

let  popularProduct = Object.entries(products)
  .sort((a, b) => b[1] - a[1])[0];
console.log(`Самый популярный товар: ${popularProduct[0]}, продано: ${popularProduct[1]} шт.`);

