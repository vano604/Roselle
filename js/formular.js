const form = document.getElementById('contactForm');
  
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  fetch("https://script.google.com/macros/s/AKfycbxy6snR5hCztOFqC5Wz2iyjhMkMMJ25XEQPasmgmHqqbkzI5MH3ITri0PHQBQMHWm3_Qw/exec", {
    method: 'POST',
    body: formData
  })
  .then(response => response.text())
  .then(result => {
    alert('Datele sunt trimise: ' + result);
    form.reset(); // curatim formularul dupa trimitere
  })
  .catch(error => {
    alert('Eroare: ' + error.message);
  });
});