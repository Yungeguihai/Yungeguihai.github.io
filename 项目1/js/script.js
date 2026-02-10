// 导航栏响应式功能
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // 轮播功能
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.slider-controls .prev');
    const nextBtn = document.querySelector('.slider-controls .next');

    if (slider && slides.length > 0) {
        let currentSlide = 0;

        // 初始化轮播
        function initSlider() {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[currentSlide].classList.add('active');
        }

        // 下一张幻灯片
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            initSlider();
        }

        // 上一张幻灯片
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            initSlider();
        }

        // 自动播放
        let slideInterval = setInterval(nextSlide, 5000);

        // 重置自动播放
        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        }

        // 绑定事件
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
        }

        // 初始化
        initSlider();
    }

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 产品卡片悬停效果
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 分类卡片悬停效果
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 导航链接高亮
    const currentPage = window.location.pathname;
    const navLinksAll = document.querySelectorAll('.nav-links a');
    navLinksAll.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        if (currentPage === linkPath || (currentPage === '/' && linkPath === '/index.html')) {
            link.style.color = '#3498db';
            link.style.fontWeight = '700';
        }
    });

    // 图片懒加载
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.style.opacity = '0';
                    image.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        image.style.opacity = '1';
                    }, 100);
                    observer.unobserve(image);
                }
            });
        });

        // 观察所有图片
        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });

        // 观察所有背景图片元素
        document.querySelectorAll('[style*="background-image"]').forEach(el => {
            imageObserver.observe(el);
        });
    }

    // 表单提交功能
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // 简单的表单验证
            const name = document.querySelector('#name').value;
            const email = document.querySelector('#email').value;
            const message = document.querySelector('#message').value;

            if (name && email && message) {
                // 这里可以添加实际的表单提交逻辑
                alert('感谢您的留言，我们会尽快回复您！');
                contactForm.reset();
            } else {
                alert('请填写所有必填字段');
            }
        });
    }

    // 返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: #3498db;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1000;
    `;
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
        } else {
            backToTopBtn.style.opacity = '0';
        }
    });

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 页面加载动画
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    console.log('New Bee 网站加载完成！');
});

// 产品数据（用于产品详情页面）
const products = [
    {
        id: 1,
        name: '现代简约沙发',
        price: 2999,
        category: 'living-room',
        description: '这款现代简约风格的沙发采用高品质面料，舒适耐用，适合各种家居风格。',
        features: ['高品质面料', '舒适海绵填充', '稳固木质框架', '易于清洁'],
        images: ['现代简约沙发.jpg', 'product1-2.jpg', 'product1-3.jpg']
    },
    {
        id: 2,
        name: '北欧风格茶几',
        price: 899,
        category: 'living-room',
        description: '北欧风格的茶几，采用实木材质，简约时尚，为您的客厅增添温馨氛围。',
        features: ['实木材质', '简约设计', '防潮处理', '易于组装'],
        images: ['北欧风格茶几.jpg', 'product2-2.jpg', 'product2-3.jpg']
    },
    {
        id: 3,
        name: '轻奢吊灯',
        price: 1299,
        category: 'lighting',
        description: '轻奢风格的吊灯，采用优质金属材质，灯光柔和，为您的家增添奢华感。',
        features: ['优质金属材质', 'LED光源', '可调节高度', '节能省电'],
        images: ['轻奢吊灯.jpg', 'product3-2.jpg', 'product3-3.jpg']
    },
    {
        id: 4,
        name: '简约书桌',
        price: 1599,
        category: 'home-office',
        description: '简约风格的书桌，采用环保板材，桌面宽敞，适合学习和工作使用。',
        features: ['环保板材', '宽敞桌面', '稳固结构', '防滑脚垫'],
        images: ['简约书桌.jpg', 'product4-2.jpg', 'product4-3.jpg']
    }
];

// 分类数据
const categories = [
    {
        id: 'living-room',
        name: '客厅',
        description: '客厅是家庭活动的中心，我们为您提供各种风格的客厅家具和装饰。',
        image: 'living-room.jpg'
    },
    {
        id: 'bedroom',
        name: '卧室',
        description: '卧室是休息的地方，我们为您提供舒适的卧室家具和温馨的装饰。',
        image: 'bedroom.jpg'
    },
    {
        id: 'kitchen',
        name: '厨房',
        description: '厨房是烹饪的地方，我们为您提供实用的厨房家具和装饰。',
        image: 'kitchen.jpg'
    },
    {
        id: 'bathroom',
        name: '浴室',
        description: '浴室是放松的地方，我们为您提供高品质的浴室家具和装饰。',
        image: 'bathroom.jpg'
    }
];