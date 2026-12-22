(() => {
  const GROUP_LINKS = [
    'https://chat.whatsapp.com/JgIhGubVDVyKo36fAfn3XV',
    'https://chat.whatsapp.com/FwWu8kWJIHnB4e78rJbfsW',
    'https://chat.whatsapp.com/KjFiO778i164MSbFYNg7xo',
    'https://chat.whatsapp.com/KxzV4JumnIB16eG6bx6Nod',
    'https://chat.whatsapp.com/IvdqP35qErkKup2iyzojcf',
    'https://chat.whatsapp.com/EkEF9YGy79j5wFCpO3Y52T',
    'https://chat.whatsapp.com/HZ3arnmleiRDkQJVjaKQOK',
    'https://chat.whatsapp.com/BRNmOGvcHyhCPHtOBhksFC',
    'https://chat.whatsapp.com/FeXMZaRO5t6AmVKloACipM',
    'https://chat.whatsapp.com/JGaaKw9e10O2E4GRTI1ib1',
    'https://chat.whatsapp.com/GX8ZGYNVrb15fXZuoxFsTM',
    'https://chat.whatsapp.com/I8dbd8iQ7W0KBEWabsGZ47',
    'https://chat.whatsapp.com/CmcXHjKVXOsDNDzdk8FMOy',
    'https://chat.whatsapp.com/GJFjJ84R5Qs71xNRw4yuNx',
    'https://chat.whatsapp.com/FdAJKdzYEFdJCr4J3pEGVO',
    'https://chat.whatsapp.com/Db9BRsjA6LCDIOLir24lkY',
    'https://chat.whatsapp.com/JVk43nFYRa9BSUYImFCPyK',
    'https://chat.whatsapp.com/HrHFMBAWd6Y53YxNTX7OwG',
    'https://chat.whatsapp.com/FEQin6WjAyn3i1Y3Pl2jc8',
  ];
  const pick = () => GROUP_LINKS[Math.floor(Math.random() * GROUP_LINKS.length)];

  for (const link of document.querySelectorAll('[data-group-link]')) {
    link.href = pick();
    link.addEventListener('click', () => {
      link.href = pick();
    });
  }
})();
