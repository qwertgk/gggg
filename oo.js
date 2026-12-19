// 核心：整屏切换页面函数
function switchPage(pageId, navElement) {
    // 隐藏所有页面
    var pages = document.querySelectorAll('.page');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove('active');
        pages[i].style.display = 'none';
    }

    // 显示目标页面
    var target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
        target.style.display = 'block';
    }

    // 导航按钮高亮
    var links = document.querySelectorAll('.nav a');
    for (var j = 0; j < links.length; j++) {
        links[j].classList.remove('active');
    }
    if (navElement) {
        navElement.classList.add('active');
    }

    // 切换后强制回到页面最顶部
    window.scrollTo(0, 0);
}

// 轮播图特效
var index = 0;
var slides = document.querySelectorAll('.slide');

function showSlide(n) {
    if (slides.length === 0) return;
    for (var i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    slides[n].classList.add('active');
}

if (slides.length > 0) {
    showSlide(0);
    setInterval(function() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }, 4000);
}

// 表单提交提示
var form = document.getElementById('promiseForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('提交成功！感谢您践行红色文明旅游，我们将尽快与您联系。');
        form.reset();
    });
}
// 鼠标放到魔方上自动加上展开状态，移开也不收回
var cubeWrapper = document.querySelector('.cube-wrapper');
if (cubeWrapper) {
    cubeWrapper.addEventListener('mouseenter', function() {
        cubeWrapper.classList.add('expanded');
    });
}
// 景区介绍图片点击放大预览
var lightbox = document.getElementById('lightbox');
var lightboxImg = document.getElementById('lightbox-img');
if (lightbox && lightboxImg) {
    document.querySelectorAll('#page-about img').forEach(function(img) {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', function() {
            lightboxImg.src = this.src;
            lightbox.style.display = 'flex';
        });
    });

    lightbox.addEventListener('click', function() {
        lightbox.style.display = 'none';
        lightboxImg.src = '';
    });
}
// 返回顶部按钮：下滑超过300px才出现
var backTop = document.getElementById('backTop');
if (backTop) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backTop.style.display = 'block';
        } else {
            backTop.style.display = 'none';
        }
    });
}
// 实时时间与景区开放状态
function updateLiveTime() {
    var now = new Date();
    var h = String(now.getHours()).padStart(2, '0');
    var m = String(now.getMinutes()).padStart(2, '0');
    var s = String(now.getSeconds()).padStart(2, '0');
    var timeStr = h + ':' + m + ':' + s;
    var liveEl = document.getElementById('liveTime');
    if (liveEl) liveEl.innerText = timeStr;

    // 判断每个景点是否开放
    var currentHour = now.getHours() + now.getMinutes() / 60;
    document.querySelectorAll('#page-civilized td[data-open]').forEach(function(td) {
        var open = parseFloat(td.getAttribute('data-open'));
        var close = parseFloat(td.getAttribute('data-close'));
        if (currentHour >= open && currentHour < close) {
            td.innerText = '🟢 正在开放';
            td.style.color = '#2e7d32';
            td.style.fontWeight = 'bold';
        } else if (currentHour < open) {
            td.innerText = '🟡 未开放';
            td.style.color = '#b26a00';
        } else {
            td.innerText = '🔴 已闭馆';
            td.style.color = '#C62828';
        }
    });
}

// 每秒更新一次
setInterval(updateLiveTime, 1000);
updateLiveTime();

// 滑到数据可视化才播放进度条
window.addEventListener('scroll', function() {
    var vizBox = document.querySelector('.viz-box');
    if (!vizBox) return;
    var top = vizBox.getBoundingClientRect().top;
    var winH = window.innerHeight;
    var fills = document.querySelectorAll('.viz-fill');

    if (top < winH * 0.8 && top > -300) {
        fills.forEach(function(el) { el.classList.add('active'); });
    } else {
        fills.forEach(function(el) { el.classList.remove('active'); });
    }
});