for(const event of ['htmx:sendError','htmx:responseError']) {
  document.body.addEventListener(event,()=>document.querySelector('#error').textContent='Не удалось выполнить запрос. Проверьте подключение к серверу.');
}
document.body.addEventListener('htmx:beforeRequest',()=>document.querySelector('#error').textContent='');
