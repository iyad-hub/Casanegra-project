document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            this.classList.add('added');
            setTimeout(() => {
                this.classList.remove('added');
            }, 2000);
        });
    });