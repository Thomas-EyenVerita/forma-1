// ====== DATOS DEL MENÚ ======
const MENU = [
  {
    id: 'cafe',
    title: 'Café',
    items: [
      { name: 'Espresso', desc: 'Doble extracción, crema intensa', price: '$250' },
      { name: 'Americano', desc: 'Espresso con agua larga', price: '$280' },
      { name: 'Cappuccino', desc: 'Espuma de leche y cacao', price: '$420' },
      { name: 'Latte', desc: 'Espresso suave con leche vaporizada', price: '$430' }
    ]
  },
  {
    id: 'tes',
    title: 'Tés',
    items: [
      { name: 'Té Negro', desc: 'Clásico e infusionado a medida', price: '$220' },
      { name: 'Té Verde', desc: 'Fresco y antioxidante', price: '$230' },
      { name: 'Infusión de Hierbas', desc: 'Menta, manzanilla o mezcla detox', price: '$240' }
    ]
  },
  {
    id: 'pasteleria',
    title: 'Pastelería',
    items: [
      { name: 'Croissant', desc: 'Hoja ligera, manteca francesa', price: '$380' },
      { name: 'Muffin de Arándanos', desc: 'Casero y esponjoso', price: '$350' },
      { name: 'Tarta de Limón', desc: 'Base crujiente y crema suave', price: '$400' }
    ]
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    items: [
      { name: 'Sándwich de Jamón & Queso', desc: 'Pan artesanal, queso fundido', price: '$490' },
      { name: 'Veggie', desc: 'Hummus, zucchini y berenjena asada', price: '$520' },
      { name: 'Pollo BBQ', desc: 'Pechuga grillada y salsa barbacoa', price: '$550' }
    ]
  },
  {
    id: 'bebidas-frias',
    title: 'Bebidas frías',
    items: [
      { name: 'Iced Latte', desc: 'Espresso, leche fría y hielo', price: '$450' },
      { name: 'Limonada casera', desc: 'Con hierbas y toque de miel', price: '$300' },
      { name: 'Cold Brew', desc: 'Café filtrado en frío por 12 horas', price: '$460' }
    ]
  }
];

// ====== GENERAR MENÚ INTERACTIVO ======
const accordion = document.getElementById('menuAccordion');

MENU.forEach(section => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="card-header" data-target="${section.id}">
      <h3>${section.title}</h3>
      <div class="chev">+</div>
    </div>
    <div class="card-body" id="${section.id}">
      ${section.items.map(item => `
        <div class="menu-item">
          <div class="meta">
            <div class="name">${item.name}</div>
            <div class="desc">${item.desc}</div>
          </div>
          <div class="price">${item.price}</div>
        </div>
      `).join('')}
    </div>
  `;
  accordion.appendChild(card);
});

// ====== LÓGICA DE DESPLIEGUE ======
document.querySelectorAll('.card-header').forEach(header => {
  header.addEventListener('click', () => {
    const target = document.getElementById(header.dataset.target);
    const isOpen = target.classList.contains('open');

    document.querySelectorAll('.card-body').forEach(b => {
      b.style.maxHeight = '0';
      b.classList.remove('open');
      b.previousElementSibling.querySelector('.chev').textContent = '+';
      b.previousElementSibling.querySelector('.chev').classList.remove('rotated');
    });

    if (!isOpen) {
      target.classList.add('open');
      target.style.maxHeight = target.scrollHeight + 'px';
      header.querySelector('.chev').textContent = '–';
      header.querySelector('.chev').classList.add('rotated');
    }
  });
});

// ====== FORMULARIO DE CONTACTO ======
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = 'Por favor completá todos los campos.';
    formMessage.style.color = 'tomato';
    return;
  }

  formMessage.textContent = 'Enviando mensaje...';
  formMessage.style.color = '#ccc';

  setTimeout(() => {
    formMessage.textContent = '¡Gracias! Tu mensaje fue enviado correctamente.';
    formMessage.style.color = 'lightgreen';
    form.reset();
  }, 1200);
});

// ====== AÑO AUTOMÁTICO EN FOOTER ======
document.getElementById('year').textContent = new Date().getFullYear();

// ====== SUAVIZAR DESPLAZAMIENTO EN MOBILE ======
document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});