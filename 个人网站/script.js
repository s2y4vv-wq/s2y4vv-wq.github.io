// 作品数据
const worksData = [
    {
        id: 1,
        title: "几何动画系列",
        category: "动画制作",
        description: "这是一系列基于几何形状的抽象动画作品，通过简洁的线条和形状，探索运动与空间的关系。作品采用黑白灰为主色调，搭配蓝色点缀，营造出简约而现代的视觉效果。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20minimalist%20abstract%20animation%20frame%20with%20geometric%20shapes%20in%20black%20and%20white%20with%20blue%20accent&image_size=square_hd",
        date: "2024-01-15"
    },
    {
        id: 2,
        title: "AICG剪辑实验",
        category: "AICG剪辑",
        description: "这是一个利用人工智能生成内容(AICG)技术进行的剪辑实验项目。通过算法生成的视觉元素，结合传统剪辑手法，创造出独特的视觉叙事效果。作品探索了AI与人类创意的结合可能性。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20minimalist%20AICG%20clip%20showing%20dynamic%20movement%20with%20geometric%20patterns&image_size=square_hd",
        date: "2024-02-20"
    },
    {
        id: 3,
        title: "动感图形设计",
        category: "motion graphics",
        description: "这是一组动感图形设计作品，通过流畅的线条和动态效果，展现了现代数字艺术的魅力。作品强调功能与形式的统一，通过简洁的视觉语言传达复杂的信息。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20minimalist%20motion%20graphics%20with%20clean%20lines%20and%20blue%20accent&image_size=square_hd",
        date: "2024-03-10"
    },
    {
        id: 4,
        title: "3D几何空间",
        category: "3D动画",
        description: "这是一个3D几何空间探索项目，通过构建抽象的三维几何结构，创造出沉浸式的视觉体验。作品运用了现代3D渲染技术，结合极简的设计风格，展现了空间与形式的关系。",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=A%20minimalist%203D%20animation%20scene%20with%20geometric%20forms%20in%20black%20white%20and%20blue&image_size=square_hd",
        date: "2024-04-05"
    }
];

// DOM元素
const workCards = document.querySelectorAll('.work-card');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.querySelector('.navbar');
const fadeElements = document.querySelectorAll('.fade-in');

// 跳转到作品详情页面
function goToWorkDetail(workId) {
    window.location.href = `work.html?id=${workId}`;
}

// 点击作品卡片跳转到详情页面
workCards.forEach(card => {
    card.addEventListener('click', () => {
        const workId = card.getAttribute('data-work-id');
        goToWorkDetail(workId);
    });
});

// 在作品详情页面加载作品信息
function loadWorkDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const workId = urlParams.get('id');
    if (workId) {
        const work = worksData.find(item => item.id == workId);
        if (work) {
            document.getElementById('work-title').textContent = work.title;
            document.getElementById('work-category').textContent = work.category;
            document.getElementById('work-description').textContent = work.description;
            document.getElementById('work-date').textContent = work.date;
            
            const mediaContainer = document.getElementById('work-media');
            if (work.video) {
                mediaContainer.innerHTML = `<video src="${work.video}" controls></video>`;
            } else {
                mediaContainer.innerHTML = `<img src="${work.image}" alt="${work.title}">`;
            }
        }
    }
}

// 加载作品详情（如果在详情页面）
if (window.location.pathname.includes('work.html')) {
    loadWorkDetail();
    
    // 返回按钮点击事件
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.history.back();
        });
    }
}

// 导航栏滚动效果
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.backgroundColor = '#fff';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// 滚动渐显效果
function checkFade() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkFade);
checkFade(); // 初始检查

// 导航链接点击事件
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // 移除所有链接的active类
        navLinks.forEach(item => item.classList.remove('active'));
        // 添加当前链接的active类
        link.classList.add('active');
    });
});

// 波纹效果
function addRippleEffect() {
    const rippleElements = document.querySelectorAll('a, .work-card, .close-modal');
    rippleElements.forEach(element => {
        element.classList.add('ripple');
    });
}

addRippleEffect();

// 视频上传功能
function initVideoUpload() {
    const uploadBtn = document.getElementById('upload-btn');
    const videoUpload = document.getElementById('video-upload');
    
    if (uploadBtn && videoUpload) {
        // 点击上传按钮触发文件选择
        uploadBtn.addEventListener('click', () => {
            videoUpload.click();
        });
        
        // 处理文件选择
        videoUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                // 创建视频预览
                const videoURL = URL.createObjectURL(file);
                
                // 创建新的作品数据
                const newWork = {
                    id: Date.now(),
                    title: '新上传视频',
                    category: '视频作品',
                    description: '用户上传的视频作品',
                    video: videoURL,
                    date: new Date().toISOString().split('T')[0]
                };
                
                // 添加到作品数据
                worksData.push(newWork);
                
                // 创建新的作品卡片
                createWorkCard(newWork);
                
                // 重置文件输入
                videoUpload.value = '';
                
                // 提示上传成功
                alert('视频上传成功！');
            }
        });
    }
}

// 创建作品卡片
function createWorkCard(work) {
    const worksGrid = document.querySelector('.works-grid');
    if (worksGrid) {
        const card = document.createElement('div');
        card.className = 'work-card';
        card.setAttribute('data-work-id', work.id);
        
        // 根据是否有视频决定显示内容
        let mediaContent;
        if (work.video) {
            mediaContent = `
                <div class="work-card-image">
                    <video src="${work.video}" muted loop playsinline></video>
                </div>
            `;
        } else {
            mediaContent = `
                <div class="work-card-image">
                    <img src="${work.image}" alt="${work.title}">
                </div>
            `;
        }
        
        card.innerHTML = `
            ${mediaContent}
            <div class="work-card-content">
                <h3 class="work-card-title">${work.title}</h3>
                <p class="work-card-category">${work.category}</p>
            </div>
        `;
        
        // 添加点击事件
        card.addEventListener('click', () => {
            goToWorkDetail(work.id);
        });
        
        // 添加到网格中（在上传卡片之前）
        const uploadCard = document.querySelector('.upload-card');
        if (uploadCard) {
            worksGrid.insertBefore(card, uploadCard);
        } else {
            worksGrid.appendChild(card);
        }
    }
}

// 初始化视频上传功能
initVideoUpload();

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});