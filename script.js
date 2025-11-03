// كود JavaScript للتفاعلية
document.addEventListener('DOMContentLoaded', function() {
    // تنعيم التمرير للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // إغلاق القائمة المتنقلة إذا كانت مفتوحة
                if (navLinks.classList.contains('active')) {
                    navToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // إضافة تأثير للشريط العلوي عند التمرير
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // تفعيل تأثيرات الظهور للعناصر
        activateScrollAnimations();
    });

    // القائمة المتنقلة للهواتف
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // تأثير الكتابة في العنوان
    const typingText = document.querySelector('.typing-text');
    const texts = ['مذهل', 'رائع', 'احترافي'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function typeEffect() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            // حالة الحذف
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            // حالة الكتابة
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        // تغيير حالة الكتابة/الحذف
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 1000; // انتظار قبل البدء في الحذف
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500; // انتظار قبل البدء في الكتابة
        }
        
        setTimeout(typeEffect, typingSpeed);
    }
    
    // بدء تأثير الكتابة بعد تحميل الصفحة
    setTimeout(typeEffect, 1000);

    // تأثيرات العدّاد في قسم البداية
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000; // مدة الحركة بالمللي ثانية
        const step = target / (duration / 16); // 60 إطار في الثانية
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // محاكاة تحميل الملف
    const downloadBtn = document.querySelector('.download-btn');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            if (this.classList.contains('downloading')) return;
            
            this.classList.add('downloading');
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
            
            // محاكاة تقدم التحميل
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 10;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    progressFill.style.width = '100%';
                    progressText.textContent = 'تم التحميل بنجاح!';
                    
                    setTimeout(() => {
                        this.innerHTML = '<i class="fas fa-check"></i> تم التحميل!';
                        
                        setTimeout(() => {
                            this.innerHTML = '<i class="fas fa-download"></i> تحميل الملف';
                            this.classList.remove('downloading');
                            progressFill.style.width = '0%';
                            progressText.textContent = 'جاهز للتحميل';
                        }, 2000);
                    }, 500);
                } else {
                    progressFill.style.width = `${progress}%`;
                    progressText.textContent = `جاري التحميل ${Math.floor(progress)}%`;
                }
            }, 100);
        });
    }
    
    // تفعيل تأثيرات الظهور عند التمرير
    function activateScrollAnimations() {
        const elements = document.querySelectorAll('.presentation-viewer, .download-card, .info-card');
        const windowHeight = window.innerHeight;
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('visible');
            }
        });
        
        // تفعيل عداد الإحصائيات عند ظهورها
        const statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            const statsTop = statsSection.getBoundingClientRect().top;
            
            if (statsTop < windowHeight - 100 && !statsSection.classList.contains('animated')) {
                statsSection.classList.add('animated');
                statNumbers.forEach(animateCounter);
            }
        }
    }
    
    // تفعيل تأثيرات الظهور عند التحميل
    activateScrollAnimations();
    
    // إضافة تأثيرات للبطاقات عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // تطبيق تأثيرات الظهور على العناصر
    const animatedElements = document.querySelectorAll('.info-card, .download-card, .presentation-viewer');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
    
    // إضافة تأثيرات تفاعلية لأزرار التحكم
    const controlBtns = document.querySelectorAll('.control-btn');
    
    controlBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // محاكاة وظيفة الزر
            if (this.querySelector('.fa-play')) {
                alert('سيتم تشغيل العرض قريباً!');
            } else if (this.querySelector('.fa-expand')) {
                alert('سيتم فتح العرض في وضع ملء الشاشة!');
            }
        });
    });
});