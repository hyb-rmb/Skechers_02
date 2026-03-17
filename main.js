/**
 * Skechers Puzzle RMB - Card Game Logic
 */

window.onload = () => {
    const bannerContent = document.querySelector('.banner-content');
    const cardItems = document.querySelectorAll('.card-item');

    // Definisi aset kartu
    const cardImages = ['card1.png', 'card2.png', 'card3.png', 'card4.png'];
    // Buat deck (2x tiap gambar = 8 kartu)
    let deck = [...cardImages, ...cardImages];

    // Acak deck (Fisher-Yates)
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    let flippedCards = [];
    let matchedCount = 0;
    let isProcessing = false;

    setTimeout(() => {
        if (bannerContent) {
            bannerContent.classList.add('is-animated');
            console.log("Animation Triggered");


            setTimeout(() => {
                const characterGroup = document.querySelector('.character-group');
                if (characterGroup) {
                    characterGroup.classList.add('is-swapped');
                    console.log("Model transition triggered (Cross-fade)");
                }
            }, 6000);
        }
    }, 1500);

    if (bannerContent) {
        bannerContent.addEventListener('click', (e) => {
            // Jika yang diklik adalah kartu (atau di dalam kartu), jangan redirect
            if (e.target.closest('.card-item')) {
                return;
            }

            // Redirect ke landing page
            window.open('https://www.skechers.id/ramadan-2026', '_blank');
            console.log("Redirect triggered to Skechers Ramadan 2026");
        });
    }

    // Inisialisasi klik kartu
    cardItems.forEach((card, index) => {
        // Simpan data gambar asli di element
        card.dataset.image = deck[index];
        card.dataset.index = index;

        card.addEventListener('click', () => {
            handleCardClick(card);
        });
    });

    function handleCardClick(card) {
        // Cegah klik jika sedang proses cek, kartu sudah terbuka, atau sudah ketemu pasangannya
        if (isProcessing || card.classList.contains('revealed') || card.classList.contains('matched')) {
            return;
        }

        // Tampilkan gambar asli
        const originalSrc = `assets/${card.dataset.image}`;
        card.src = originalSrc;
        card.classList.add('revealed');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            isProcessing = true;
            checkMatch();
        }
    }

    function checkMatch() {
        const [card1, card2] = flippedCards;
        const isMatch = card1.dataset.image === card2.dataset.image;

        setTimeout(() => {
            if (isMatch) {
                // MATCH: Biarkan terbuka
                card1.classList.add('matched');
                card2.classList.add('matched');
                matchedCount += 2;
                console.log("Match Found!");

                if (matchedCount === 8) {
                    console.log("Game Complete!");
                    // Redirect setelah jeda agar user sempat melihat kartu terakhir terbuka
                    setTimeout(() => {
                        window.open('https://www.skechers.id/ramadan-2026', '_blank');
                    }, 1000);
                }
            } else {
                // MISMATCH: Tampilkan oops.png sebentar
                card1.src = 'assets/oops.png';
                card2.src = 'assets/oops.png';

                setTimeout(() => {
                    // Balik lagi ke card00.png
                    card1.src = 'assets/card00.png';
                    card2.src = 'assets/card00.png';
                    card1.classList.remove('revealed');
                    card2.classList.remove('revealed');
                }, 800);
            }

            flippedCards = [];
            isProcessing = false;
        }, 800);
    }
};