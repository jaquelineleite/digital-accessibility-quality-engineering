const form = document.querySelector('#pix-form');
const formArea = document.querySelector('#form-area');
const result = document.querySelector('#resultado');
const summary = document.querySelector('#resultado-resumo');
const feedback = document.querySelector('#feedback');
const restart = document.querySelector('#reiniciar');

const checks = {
  nome: (value) => value.trim().length >= 2 ? '' : 'Informe um nome fictício com pelo menos 2 caracteres.',
  chave: (value) => value.trim().length >= 5 ? '' : 'Informe uma chave fictícia com pelo menos 5 caracteres.',
  valor: (value) => {
    const text = value.trim();
    if (!/^\d+(,\d{1,2})?$/.test(text)) return 'Informe um valor válido, por exemplo 25,50.';
    const amount = Number(text.replace(',', '.'));
    if (amount < 0.01 || amount > 10000) return 'O valor deve estar entre R$ 0,01 e R$ 10.000,00.';
    return '';
  }
};

function showFieldError(id, message) {
  const field = document.getElementById(id);
  document.getElementById(`${id}-erro`).textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
}

for (const id of Object.keys(checks)) {
  document.getElementById(id).addEventListener('input', () => {
    showFieldError(id, '');
    feedback.textContent = '';
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const [id, check] of Object.entries(checks)) {
    const field = document.getElementById(id);
    const error = check(field.value);
    showFieldError(id, error);
    if (error && !firstInvalid) firstInvalid = field;
  }
  if (firstInvalid) {
    feedback.textContent = 'Revise os campos destacados antes de continuar.';
    firstInvalid.focus();
    return;
  }

  const nome = document.getElementById('nome').value.trim();
  const value = Number(document.getElementById('valor').value.trim().replace(',', '.'));
  const formatted = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  summary.textContent = `Transferência fictícia para ${nome}, no valor de ${formatted}.`;
  formArea.hidden = true;
  result.hidden = false;
  result.focus();
});

restart.addEventListener('click', () => {
  form.reset();
  for (const id of Object.keys(checks)) showFieldError(id, '');
  feedback.textContent = '';
  result.hidden = true;
  formArea.hidden = false;
  document.getElementById('nome').focus();
});
