/**
 * LIMINAL ARCHIVE
 * 阈限档案室 - 交互脚本
 */

document.addEventListener('DOMContentLoaded', function() {

    // 导航元素
    const navItems = document.querySelectorAll('.nav-item');
    const archiveCards = document.querySelectorAll('.archive-card');
    const backBtns = document.querySelectorAll('.case-back-btn');
    const caseSections = document.querySelectorAll('.case-section');

    // 平滑滚动到指定区域
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // 导航点击
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;

            // 更新活跃状态
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            // 滚动到对应区域
            scrollToSection(section);
        });
    });

    // 卡片点击 - 打开案例详情
    archiveCards.forEach(card => {
        card.addEventListener('click', function() {
            const caseId = this.dataset.case;
            const targetSection = document.getElementById('case-' + caseId);

            if (targetSection) {
                // 隐藏所有案例详情
                caseSections.forEach(section => {
                    section.classList.remove('active');
                });

                // 显示目标案例
                targetSection.classList.add('active');

                // 滚动到案例
                targetSection.scrollIntoView({ behavior: 'smooth' });

                // 更新导航状态
                navItems.forEach(nav => nav.classList.remove('active'));
            }
        });
    });

    // 返回按钮
    backBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const backTarget = this.dataset.back;

            // 隐藏案例详情
            caseSections.forEach(section => {
                section.classList.remove('active');
            });

            // 返回目标区域
            scrollToSection(backTarget);

            // 更新导航
            navItems.forEach(nav => nav.classList.remove('active'));
            document.querySelector('[data-section="' + backTarget + '"]').classList.add('active');
        });
    });

    // 案例底部导航
    const footerNavBtns = document.querySelectorAll('.case-footer-nav .nav-btn');

    footerNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const caseId = this.dataset.case;
            const backTarget = this.dataset.back;

            if (backTarget) {
                // 返回档案目录
                caseSections.forEach(section => {
                    section.classList.remove('active');
                });
                scrollToSection(backTarget);
                navItems.forEach(nav => nav.classList.remove('active'));
                document.querySelector('[data-section="' + backTarget + '"]').classList.add('active');
            } else if (caseId) {
                // 切换到其他案例
                const targetSection = document.getElementById('case-' + caseId);

                if (targetSection) {
                    // 隐藏所有案例详情
                    caseSections.forEach(section => {
                        section.classList.remove('active');
                    });

                    // 显示目标案例
                    targetSection.classList.add('active');

                    // 滚动到案例顶部
                    targetSection.scrollIntoView({ behavior: 'smooth' });

                    // 更新导航状态
                    navItems.forEach(nav => nav.classList.remove('active'));
                }
            }
        });
    });

    // 滚动监听 - 更新导航状态
    const sections = document.querySelectorAll('.section');

    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;

                // 更新导航活跃状态
                navItems.forEach(nav => {
                    nav.classList.remove('active');
                    if (nav.dataset.section === sectionId) {
                        nav.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 图片懒加载淡入效果
    const images = document.querySelectorAll('img');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px)';
        img.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        imageObserver.observe(img);
    });

    // 打字机效果（引言副标题）
    const subtitle = document.querySelector('.typewriter');
    if (subtitle) {
        const text = '四个"非典型"案例重思艺术、舆论与公共性';
        let index = 0;

        function typeWriter() {
            if (index < text.length) {
                subtitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }

        // 延迟开始打字效果
        setTimeout(typeWriter, 1000);
    }

    console.log('%c[ LIMINAL ARCHIVE ]', 'color: #d4a574; font-family: serif; font-size: 14px;');
    console.log('%c当公共艺术离开实体空间...', 'color: #6b6b6b; font-style: italic;');

    // 返回顶部按钮
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        // 滚动监听显示/隐藏按钮
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        // 点击返回顶部
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
