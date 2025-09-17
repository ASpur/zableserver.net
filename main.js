document.addEventListener('DOMContentLoaded', () => {
    const sideNav = document.getElementById('sideNav');
    const toggleBtn = document.getElementById('toggleNav');
    const navItems = document.querySelectorAll('.nav-item');
    const panels = document.querySelectorAll('.panel');

    // Toggle nav collapse
    toggleBtn.addEventListener('click', () => {
        sideNav.classList.toggle('collapsed');
    });

    // Handle navigation
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active states
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Show corresponding panel
            const targetPanel = item.dataset.panel;
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetPanel) {
                    panel.classList.add('active');
                }
            });
        });
    });
});