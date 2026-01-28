// === DATA COFFEE SHOP ===
 // Array berisi data coffee shop dengan gambar, deskripsi, dan lokasi
    const coffeeShops = [
        {
            name: "Barudi Kopi",
            description: "Coffee shop cozy dengan kombinasi warna abu-abu semen dan interior kayu. Menyajikan specialty coffee dengan biji pilihan dari raostery mereka sendiri. Tempat yang sempurna untuk bersantai sambil memikirkan masa depan.",
            images: [
                "Assets/Barudi/barudiOutdoor.jpg?w=800&h=600&fit=crop",
                "Assets/Barudi/barudiView.jpg?w=800&h=600&fit=crop",
                "Assets/Barudi/barudiSuasana.jpg?w=800&h=600&fit=crop",
                "Assets/Barudi/guweh11.png?w=800&h=600&fit=crop"
            ],
            lokasi: "-Tangerang Kota-",
            mapLink: "https://maps.app.goo.gl/3AWBdeudS1PdWhJx5"
        },
        {
            name: "Memorial Coffee",
            description: "Cafe modern dengan konsep minimalis yang menenangkan. Barista berpengalaman siap membuat espresso based drinks favorit Anda. WiFi kencang dan colokan banyak untuk para pekerja remote.",
            images: [
                "Assets/Memorial/memorialOutdoor.jpg?w=800&h=600&fit=crop",
                "Assets/Memorial/memorialView.jpeg?w=800&h=600&fit=crop",
                "Assets/Memorial/memorialSuasana.jpeg?w=800&h=600&fit=crop"
            ],
            lokasi: "-Tangerang Kota-",
            mapLink: "https://maps.app.goo.gl/CmeBrwVEMaZRyaaB7"
        },
        {
            name: "Hot Road Vintage",
            description: "Suasana ramai dengan vibes vintage retro. Selain kopi, tersedia juga berbagai pilihan makanan dan minuman yang sangat bervarian. Outdoor seating tersedia dengan view yang gak kalah culture.",
            images: [
                "Assets/hotroad/hotOutdoor.jpg?w=800&h=600&fit=crop",
                "Assets/hotroad/hotrod.jpeg?w=800&h=600&fit=crop",
                "Assets/hotroad/hotrad.jpeg?w=800&h=600&fit=crop"
            ],
            lokasi: "-Tangerang Kota-",
            mapLink: "https://maps.app.goo.gl/Y9WauoWGjHrqZG138"
        },
        {
            name: "Setahun Kemarin",
            description: "coffee shop homey dengan konsep pintu masuk seperti adat jawa, selain dengan suasananya yang homey para baristanya pun memiliki skill yang sangat mumpuni. Sangat cocok untuk kalian yang ingin coffee date.",
            images: [
                "Assets/Setahun/setahunOutdoor.jpeg?w=800&h=600&fit=crop",
                "Assets/Setahun/setahunView.jpeg?w=800&h=600&fit=crop",
                "Assets/Setahun/setahunSuasana.jpeg?w=800&h=600&fit=crop"
            ],
            lokasi: "-Jakarta Pusat-",
            mapLink: "https://maps.app.goo.gl/YquMxgRLXoUzwR468"
        },
        {
            name: "Titik Nyeduh",
            description: "Coffee shop ini punya vibe tenang dan produktif, cocok buat kerja santai atau ngobrol pelan. Interiornya simpel dengan sentuhan industrial dan mural yang bikin hangat, tidak berisik secara visual. Meja kerja nyaman, cahaya cukup, kopi disajikan tanpa drama.",
            images: [
                "Assets/titik nyeduh/titikSuasana.jpeg?w=800&h=600&fit=crop",
                "Assets/titik nyeduh/titikOutdoor.jpeg?w=800&h=600&fit=crop",
                "Assets/titik nyeduh/titikView.jpeg?w=800&h=600&fit=crop"
            ],
            lokasi: "-Tangerang Kota-",
            mapLink: "https://maps.app.goo.gl/FSs8Faxn7RbbG6kf6"
        }
    ];

        // === FUNGSI MEMBUAT CARD ===
        // Fungsi untuk membuat HTML card coffee shop
        function createShopCard(shop, index) {
            const card = document.createElement('div');
            card.className = 'shop-card';
            
            // Membuat HTML untuk slider gambar
            const slidesHTML = shop.images.map(img => `
                <div class="slide">
                    <img src="${img}" alt="${shop.name}">
                </div>
            `).join('');

            // Membuat HTML untuk indicator dots
            const indicatorsHTML = shop.images.map((_, i) => `
                <div class="indicator ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
            `).join('');

            // Menyusun struktur lengkap card
            card.innerHTML = `
                <div class="slider-container" data-shop="${index}">
                    <div class="slider-wrapper">
                        ${slidesHTML}
                    </div>
                    <button class="slider-btn prev" onclick="changeSlide(${index}, -1)">‹</button>
                    <button class="slider-btn next" onclick="changeSlide(${index}, 1)">›</button>
                    <div class="slider-indicators">
                        ${indicatorsHTML}
                    </div>
                </div>
                <div class="card-content">
                    <h2 class="shop-name">${shop.name}</h2>
                    <p class="shop-description">${shop.description}</p>
                    <h3 class="shop-lokasi">${shop.lokasi}</h3>
                    <a href="${shop.mapLink}" target="_blank" class="map-link">
                        <span class="map-icon">📍</span>
                        Lihat di Google Maps
                    </a>
                </div>
            `;

            return card;
        }

        // === SLIDER FUNCTIONALITY ===
        // Menyimpan index slide aktif untuk setiap coffee shop
        let currentSlides = new Array(coffeeShops.length).fill(0);

        // Fungsi untuk mengubah slide
        function changeSlide(shopIndex, direction) {
            const shop = coffeeShops[shopIndex];
            const totalSlides = shop.images.length;
            
            // Update index slide
            currentSlides[shopIndex] += direction;
            
            // Loop kembali ke awal/akhir jika sudah di ujung
            if (currentSlides[shopIndex] < 0) {
                currentSlides[shopIndex] = totalSlides - 1;
            } else if (currentSlides[shopIndex] >= totalSlides) {
                currentSlides[shopIndex] = 0;
            }
            
            // Update tampilan slider
            updateSlider(shopIndex);
        }

        // Fungsi untuk update tampilan slider
        function updateSlider(shopIndex) {
            const container = document.querySelector(`[data-shop="${shopIndex}"]`);
            const wrapper = container.querySelector('.slider-wrapper');
            const indicators = container.querySelectorAll('.indicator');
            
            // Geser slider dengan transform
            const offset = -currentSlides[shopIndex] * 100;
            wrapper.style.transform = `translateX(${offset}%)`;
            
            // Update indicator aktif
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentSlides[shopIndex]);
            });
        }

        // === INISIALISASI ===
        // Render semua card coffee shop saat halaman dimuat
        function init() {
            const grid = document.getElementById('shopGrid');
            coffeeShops.forEach((shop, index) => {
                const card = createShopCard(shop, index);
                grid.appendChild(card);
            });
        }

        // Jalankan inisialisasi saat DOM sudah siap
        init();