const menuData = {
  popular: [
    { name: 'Nahar Seti', desc: 'Dönər toyuq ilə + Mərci şorbası + Coca-Cola® 300ml', price: '6.00', badge: 'Populyar' },
    { name: 'Lahmacun Seti Sadə', desc: '5 ədəd sadə lahmacun al — 1 ədəd hədiyyə qazan!', price: '14.00', badge: 'Populyar' },
    { name: 'Pizza Toyuq ilə', desc: 'Toyuq, pomidor, pizza sousu, bibər, mozzarella, zeytun', price: '8.00' },
    { name: 'Qarışıq Pizza', desc: 'Sous, toyuq, kolbasa, mozzarella, zeytun, göbələk, qarğıdalı', price: '9.00' },
    { name: 'Plovüstü Dönər', desc: 'Mal əti, düyü, pomidor, turşu xiyar, dönər sousu, mayonez', price: '8.50' },
    { name: 'Şagird Seti', desc: 'Burger toyuq ilə + Kartof fri + Coca-Cola® 300ml', price: '7.00' },
  ],
  lahmacun: [
    { name: 'Sadə Lahmacun', desc: 'Xəmir, qiymə', price: '2.80', badge: 'Populyar' },
    { name: 'Acılı Lahmacun', desc: 'Xəmir, qiymə ət, acı bibər', price: '2.80' },
    { name: 'Pendirli Lahmacun', desc: 'Xəmir, qiymə, mozzarella', price: '3.40' },
    { name: 'Lahmacun Qoz ilə', desc: 'Xəmir, kıyılmış ət, qoz', price: '3.40' },
    { name: 'Qarışıq Lahmacun', desc: 'Xəmir, qiymə ət, qoz, mozzarella', price: '3.70' },
    { name: 'Lahmacun Seti Acılı', desc: '5 ədəd acılı lahmacun al — 1 ədəd hədiyyə!', price: '14.00' },
  ],
  pizza: [
    { name: 'Pizza Margarita', desc: 'Pomidor, bibər, mozzarella, zeytun', price: '7.00' },
    { name: 'Pizza Toyuq ilə', desc: 'Toyuq, pomidor, pizza sousu, bibər, mozzarella', price: '8.00' },
    { name: 'Pizza Mexicano', desc: 'Acılı sous, döyülmüş ət, bibər, mozzarella, göbələk', price: '8.00' },
    { name: 'Pizza Sosis ilə', desc: 'Pizza sousu, mozzarella, sosis, pomidor, bibər', price: '8.00' },
    { name: 'Pizza Sucuk ilə', desc: 'Sucuk, pizza sousu, mozzarella, zeytun', price: '9.00' },
    { name: 'Qarışıq Pizza', desc: 'Toyuq, kolbasa, mozzarella, zeytun, göbələk, qarğıdalı', price: '9.00' },
  ],
  doner: [
    { name: 'Dönər Ət Çörəkdə', desc: 'Ət, dönər sousu, mayonez, dönər salatı', price: '3.40', badge: 'Populyar' },
    { name: 'Tombik Dönər', desc: 'Mal əti və ya toyuq, pomidor, xiyar, göyərti, mayonez', price: '3.50' },
    { name: 'Plovüstü Dönər', desc: 'Mal əti, düyü, pomidor, turşu xiyar, dönər sousu', price: '8.50' },
    { name: 'İsgəndər Dönər', desc: 'Mal əti, çörək qırıntıları, qatıq, pomidor, bibər', price: '10.00' },
  ],
  sets: [
    { name: 'Nahar Seti', desc: 'Dönər toyuq + Mərci şorbası + Coca-Cola® 300ml', price: '6.00' },
    { name: 'Lahmacun Seti Sadə', desc: '5 sadə lahmacun + 1 hədiyyə', price: '14.00' },
    { name: 'Lahmacun Seti Pendirli', desc: '5 pendirli lahmacun + 1 hədiyyə', price: '17.00' },
    { name: 'Lahmacun Seti Qarışıq', desc: '5 qarışıq lahmacun + 1 hədiyyə', price: '18.50' },
    { name: 'Böyük Marqarita Pizza Seti', desc: '2 böyük Marqarita pizza + 1 hədiyyə', price: '22.00' },
    { name: 'Böyük Manqal Pizza Seti', desc: '2 böyük Manqal pizza + 1 hədiyyə', price: '30.00' },
  ],
};

const menuGrid = document.getElementById('menu-grid');
const menuTabs = document.querySelectorAll('.menu-tab');
const header = document.getElementById('header');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

function renderMenu(category) {
  const items = menuData[category] || menuData.popular;
  menuGrid.innerHTML = items.map(item => `
    <article class="menu-item">
      <div class="menu-item-header">
        <h4>${item.name}</h4>
        <span class="menu-item-price">₼${item.price}</span>
      </div>
      <p>${item.desc}</p>
      ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ''}
    </article>
  `).join('');
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderMenu(tab.dataset.category);
  });
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
  const isOpen = navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

renderMenu('popular');
