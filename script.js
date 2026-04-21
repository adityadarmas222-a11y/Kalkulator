const screen = document.getElementById('screen');
const statusDiv = document.getElementById('status');

// Fungsi untuk menambah angka ke layar
function appendNumber(num) {
    if (screen.value === '0') screen.value = '';
    screen.value += num;
    statusDiv.textContent = ''; 
}

// Fungsi untuk membersihkan layar
function clearScreen() {
    screen.value = '';
    statusDiv.textContent = '';
    statusDiv.className = '';
}

// Fungsi logika genap ganjil (Ternary)
function checkParity() {
    if (screen.value === '') return;
    const num = parseInt(screen.value);
    
    const isGenap = (num % 2 === 0);
    const result = isGenap ? 'Bilangan Genap' : 'Bilangan Ganjil';
    
    statusDiv.textContent = result;
    statusDiv.className = isGenap ? 'status-genap' : 'status-ganjil';
}