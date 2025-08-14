
        document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelectorAll('.slide');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const openBtn = document.querySelector('.open-btn');
            const lightbox = document.querySelector('.lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            const lightboxCaption = document.getElementById('lightbox-caption');
            const closeBtn = document.querySelector('.close-btn');
            
            let currentIndex = 0;
            const totalSlides = slides.length;
            
            // Function to update active slide
            function updateSlide(index) {
                slides.forEach(slide => slide.classList.remove('active'));
                slides[index].classList.add('active');
                currentIndex = index;
            }
            
            // Navigation functions
            function goToPrev() {
                const newIndex = (currentIndex - 1 + totalSlides) % totalSlides;
                updateSlide(newIndex);
            }
            
            function goToNext() {
                const newIndex = (currentIndex + 1) % totalSlides;
                updateSlide(newIndex);
            }
            
            // Event listeners for buttons
            prevBtn.addEventListener('click', goToPrev);
            nextBtn.addEventListener('click', goToNext);
            
            // Keyboard navigation
            document.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowLeft') {
                    goToPrev();
                } else if (e.key === 'ArrowRight') {
                    goToNext();
                } else if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                    lightbox.classList.remove('active');
                }
            });
            
            // Lightbox functionality
            openBtn.addEventListener('click', function() {
                const activeSlide = document.querySelector('.slide.active');
                const activeImg = activeSlide.querySelector('img');
                const caption = activeSlide.querySelector('.caption').cloneNode(true);
                
                lightboxImg.src = activeImg.src;
                lightboxImg.alt = activeImg.alt;
                
                while (lightboxCaption.firstChild) {
                    lightboxCaption.removeChild(lightboxCaption.firstChild);
                }
                lightboxCaption.appendChild(caption);
                
                lightbox.classList.add('active');
            });
            
            closeBtn.addEventListener('click', function() {
                lightbox.classList.remove('active');
            });
            
            // Close lightbox when clicking outside
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.classList.remove('active');
                }
            });
            
            // Auto-advance slides (optional)
            let autoAdvance;
            function startAutoAdvance() {
                autoAdvance = setInterval(goToNext, 5000);
            }
            
            function stopAutoAdvance() {
                clearInterval(autoAdvance);
            }
            
            // Enable auto-advance
            startAutoAdvance();
            
            // Pause auto-advance when user interacts
            document.querySelector('.gallery').addEventListener('mouseenter', stopAutoAdvance);
            document.querySelector('.gallery').addEventListener('mouseleave', startAutoAdvance);
            
            // Touch events for mobile swipe
            let touchStartX = 0;
            let touchEndX = 0;
            
            document.querySelector('.slides-container').addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
            }, false);
            
            document.querySelector('.slides-container').addEventListener('touchend', function(e) {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            }, false);
            
            function handleSwipe() {
                if (touchEndX < touchStartX) {
                    goToNext();
                }
                if (touchEndX > touchStartX) {
                    goToPrev();
                }
            }
        });