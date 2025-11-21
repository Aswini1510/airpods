// 1. Get references to the HTML elements
const notificationIcon = document.getElementById('notification-icon');
const notificationPopup = document.getElementById('notification-popup');

// 2. Add an event listener to the icon
notificationIcon.addEventListener('click', () => {
    // 3. Toggle the 'show' class on the pop-up element
    // This is the core logic: if it has 'show', it's removed (hiding it); 
    // if it doesn't have 'show', it's added (showing it).
    notificationPopup.classList.toggle('show');
});

// Optional: Close the pop-up if the user clicks anywhere else on the document
document.addEventListener('click', (event) => {
    // Check if the click was NOT on the icon AND NOT inside the pop-up
    const isClickInsidePopup = notificationPopup.contains(event.target);
    const isClickOnIcon = notificationIcon.contains(event.target);

    if (!isClickInsidePopup && !isClickOnIcon && notificationPopup.classList.contains('show')) {
        // If the click is outside and the pop-up is open, close it
        notificationPopup.classList.remove('show');
    }
});

