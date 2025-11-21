const icon = document.getElementById('image-icon');
const list = document.getElementById('dropdown-list');

// Toggle the 'show' class when the icon is clicked
icon.addEventListener('click', () => {
    list.classList.toggle('show');
});

// Optional: Close when clicking outside the dropdown
document.addEventListener('click', (event) => {
    const isClickInside = list.contains(event.target) || icon.contains(event.target);
    
    if (!isClickInside && list.classList.contains('show')) {
        list.classList.remove('show');
    }
});