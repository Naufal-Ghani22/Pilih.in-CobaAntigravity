// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Interactive Roadmap Tree (roadmap.html)
    const yearHeaders = document.querySelectorAll('.year-header');
    yearHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.chevron-icon');
            
            content.classList.toggle('hidden');
            if (icon) {
                icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
    });

    // Assessment Logic (assessment.html)
    const mcqOptions = document.querySelectorAll('.mcq-option');
    mcqOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            // Remove active from siblings
            const parent = e.target.closest('.question-group');
            if (parent) {
                parent.querySelectorAll('.mcq-option').forEach(opt => {
                    opt.classList.remove('bg-primary', 'text-white', 'border-primary');
                    opt.classList.add('bg-white', 'text-gray-700', 'border-gray-200');
                });
                
                // Add to current
                e.target.classList.remove('bg-white', 'text-gray-700', 'border-gray-200');
                e.target.classList.add('bg-primary', 'text-white', 'border-primary');
            }
        });
    });
});
