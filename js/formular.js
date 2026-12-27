// Preluăm formularul de contact din pagină pentru a-i gestiona trimiterea.
const form = document.getElementById('contactForm');
  
// Interceptăm trimiterea formularului pentru a expedia datele fără reîncărcarea paginii.
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Colectăm toate valorile câmpurilor formularului într-un obiect FormData.
  const formData = new FormData(form);

  // Trimitem datele către scriptul Google Apps Script care prelucrează formularul.
  fetch("https://script.google.com/macros/s/AKfycbxy6snR5hCztOFqC5Wz2iyjhMkMMJ25XEQPasmgmHqqbkzI5MH3ITri0PHQBQMHWm3_Qw/exec", {
    method: 'POST',
    body: formData
  })
  // Citim răspunsul serviciului ca text pentru a putea afișa confirmarea.
  .then(response => response.text())
  .then(response => response.text())
  .then(result => {
    alert('Datele sunt trimise: ' + result);
    form.reset(); // curatim formularul dupa trimitere
  })
  // Dacă apare o eroare de rețea sau de trimitere, informăm utilizatorul.
  .catch(error => {
    alert('Eroare: ' + error.message);
  });
});