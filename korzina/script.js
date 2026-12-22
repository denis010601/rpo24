let cart = []; // массив товаров

// Добавить товар
function addProduct(name, price) {
  cart.push({ name: name, price: price });
  console.log(`Добавлен: ${name} — ${price} руб.`);
}

// Удалить товар по названию
function removeProduct(name) {
  const initialLength = cart.length;
  cart = cart.filter(item => item.name !== name);
  if (cart.length < initialLength) {
    console.log(`Удалён: ${name}`);
  } else {
    console.log(`Товар "${name}" не найден`);
  }
}

// Посчитать итоговую сумму
function calculateTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }
  return total;
}

// ---- Проверка работы ----
addProduct("Яблоко", 30);
addProduct("Груша", 45);
addProduct("Апельсин", 60);

console.log("Итоговая сумма:", calculateTotal()); // 135

removeProduct("Груша");
console.log("Итоговая сумма после удаления:", calculateTotal()); // 90