document.addEventListener('DOMContentLoaded', function () {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Cek preferensi tema dari local storage atau sistem
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.setAttribute('data-theme', currentTheme);
    }

    darkModeToggle.addEventListener('click', function () {
        if (body.getAttribute('data-theme') === 'light') {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });

    // Perbarui ikon saat halaman dimuat
    if (body.getAttribute('data-theme') === 'light') {
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});