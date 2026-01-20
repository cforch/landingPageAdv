// Blog Category Filter
const categoryButtons = document.querySelectorAll('.category-btn');
const blogCards = document.querySelectorAll('.blog-card-full');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        // Get selected category
        const selectedCategory = button.getAttribute('data-category');

        // Filter blog cards
        blogCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                card.classList.remove('hidden');
                // Animate in
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.classList.add('hidden');
                }, 300);
            }
        });
    });
});

// Pagination (example - would need backend implementation for real pagination)
const paginationButtons = document.querySelectorAll('.pagination-btn');

paginationButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active from all
        paginationButtons.forEach(btn => btn.classList.remove('active'));

        // Add active to clicked (except Next button)
        if (!button.textContent.includes('Next') && !button.textContent.includes('Previous')) {
            button.classList.add('active');
        }

        // Scroll to top of blog section
        const blogSection = document.querySelector('.blog-listing');
        if (blogSection) {
            window.scrollTo({
                top: blogSection.offsetTop - 120,
                behavior: 'smooth'
            });
        }
    });
});
