// Soatni yangilash funksiyasi
function updateClock() {
    const now = moment();
    
    // Hozirgi vaqtni olish
    const hours = now.format('HH');
    const minutes = now.format('mm');
    const seconds = now.format('ss');
    
    // Sana
    const date = now.format('dddd, MMMM D, YYYY');
    
    // HTMLga yozish - barchasi bir vaqtda
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    document.getElementById('date').textContent = date;
}

// Sahifa yuklanganda darhol ishga tushadi
updateClock();

// Har 1 soniyada yangilanadi
setInterval(updateClock, 1000);