function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const hamburger = document.querySelector('.menu-toggle .hamburger');
    const overlay = document.querySelector('.overlay');
    const main = document.querySelector('.main');
    const menuToggle = document.querySelector('.menu-toggle');
    sidebar.classList.toggle('hidden');
    hamburger.classList.toggle('open');
    overlay.classList.toggle('active');
    main.classList.toggle('shifted');
    if (sidebar.classList.contains('hidden')) {
        // Move menu-toggle back to body
        document.body.insertBefore(menuToggle, document.body.firstChild);
    } else {
        // Move menu-toggle inside sidebar
        sidebar.insertBefore(menuToggle, sidebar.firstChild);
    }
}

function handleMenuToggle() {
    toggleSidebar();
}

function showSection(sectionId) {
    // Scroll to the selected section
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
    // Update active menu item
    const menuItems = document.querySelectorAll('.sidebar ul li a');
    menuItems.forEach(item => item.classList.remove('active'));
    const activeItem = document.querySelector(`.sidebar ul li a[onclick*="showSection('${sectionId}')"]`);
    if (activeItem) {
        activeItem.classList.add('active');
    }
    // Close sidebar after selection
    toggleSidebar();
}

// Show home by default and set active menu item
document.addEventListener('DOMContentLoaded', function() {
    showSection('home');
    const homeItem = document.querySelector('.sidebar ul li a[href="#home"]');
    if (homeItem) {
        homeItem.classList.add('active');
    }
});
