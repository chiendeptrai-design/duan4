// darkmode.js
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('toggle');

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        // đổi text nút
        if(document.body.classList.contains('dark-mode')) {
            toggle.textContent = "☀️ Chế độ sáng";
        } else {
            toggle.textContent = "🌙 Chế độ tối";
        }
    });
});
