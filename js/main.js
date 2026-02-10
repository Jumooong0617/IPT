    let isExpanded = false;
    let currentPage = 1;

    function openEnvelope() {
        document.getElementById('wrapper').classList.add('open');
    }

    function expandCard() {
        if (!isExpanded && document.getElementById('wrapper').classList.contains('open')) {
            document.getElementById('wrapper').classList.add('expanded');
            isExpanded = true;
            showPage(1);
        }
    }

    function showPage(pageNum) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show selected page
        const page = document.getElementById('page' + pageNum);
        if (page) {
            page.classList.add('active');
            currentPage = pageNum;
            
            // Scroll to top of card
            document.getElementById('card').scrollTop = 0;
        }
    }

    function nextPage() {
        if (currentPage < 3) {
            showPage(currentPage + 1);
        }
    }

    function prevPage() {
        if (currentPage > 1) {
            showPage(currentPage - 1);
        }
    }

    function goToPage(pageNum) {
        showPage(pageNum);
    }

    function handleAnswer(answer) {
        if (answer === 'yes') {
            alert('Yay! I love you so much, Margaret! ❤️💕✨');
        } else {
            alert('Please say yes! 🥺💖 You know you want to!');
        }
    }