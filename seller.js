// ВИТОК 69: общие реквизиты продавца для юр-страниц (модерация Robokassa).
// ОГРНИП — из заявления владельца (IvettaPDD, коммит 3f2c1aa); при расхождении с выпиской ЕГРИП правится одна строка.
// ВИТОК 76: реквизиты статичны в HTML (модерация читает без JS); SELLER синхронен со статическим текстом.
const SELLER = {
  name: 'ИП Грюнберг Елена Александровна',
  inn: '575402709122',
  ogrnip: '325508100227279',
  address: '143921, Московская обл., г. Балашиха, мкр. Агрогородок, д. 19, кв. 76',
  phone: '+7 903 595-63-76',
  email: 'gryunb@yandex.ru',
  site: 'https://gryunel.ru',
};

// подставляет значения в [data-seller]; пустые значения скрывают строку [data-seller-row]
function fill() {
  document.querySelectorAll('[data-seller]').forEach(function (el) {
    var key = el.getAttribute('data-seller');
    var val = SELLER[key] || '';
    var row = el.closest('[data-seller-row]') || el;
    if (!val) {
      row.style.display = 'none';
      return;
    }
    row.style.display = '';
    el.textContent = val;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', fill);
} else {
  fill();
}