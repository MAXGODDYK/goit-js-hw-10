import { PREP_TIME } from './js/menu.js';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

export function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}

function addOrderRow(drink) {
  const row = document.createElement('li');
  row.className = 'row-pending';
  row.textContent = `⏳ ${drink} · у роботі…`;
  orderLog.append(row);
  return row;
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(form);
  const drink = data.get('drink');
  const state = data.get('state');
  const delay = PREP_TIME[drink];
  const shouldResolve = state === 'fulfilled';
  const row = addOrderRow(drink);

  makeOrder(delay, shouldResolve)
    .then(duration => {
      row.className = 'row-ok';
      row.textContent = `✅ ${drink} · готове · ${duration} ms`;
    })
    .catch(duration => {
      row.className = 'row-err';
      row.textContent = `❌ ${drink} · скасовано · ${duration} ms`;
    })
    .finally(() => {
      row.textContent += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
    });
});
