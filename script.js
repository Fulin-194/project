document.addEventListener("DOMContentLoaded", () => {
  // 配置区：选择需要打字的元素，以及打字的速度（毫秒）
  const elementsToType = [
    { selector: '#typing-heading', speed: 120 }, // 标题打字速度（稍慢）
    { selector: '#typing-desc', speed: 25 }      // 正文打字速度（较快）
  ];

  // 初始化任务队列
  const tasks = elementsToType.map(item => {
    const el = document.querySelector(item.selector);
    if (!el) return null;
    
    const text = el.textContent.trim(); // 获取原始文字
    el.textContent = '';               // 清空原始文字
    el.classList.add('typing-cursor'); // 加上光标闪烁样式
    
    return { el, text, speed: item.speed, index: 0 };
  }).filter(Boolean); // 过滤掉页面上不存在的元素

  let currentTaskIndex = 0;

  // 逐字打字的递归函数
  function typeNext() {
    if (currentTaskIndex >= tasks.length) return; // 所有任务完成

    const task = tasks[currentTaskIndex];

    // 如果当前元素还没打完
    if (task.index < task.text.length) {
      task.el.textContent += task.text.charAt(task.index);
      task.index++;
      setTimeout(typeNext, task.speed);
    } else {
      // 当前元素打完，移除光标，开始下一个元素
      task.el.classList.remove('typing-cursor');
      currentTaskIndex++;
      // 稍微停顿一下再开始下一段打字（比如等待 300 毫秒）
      setTimeout(typeNext, 300); 
    }
  }

  // 页面加载后，稍微延迟一点开始（模拟视口进入）
  setTimeout(typeNext, 500);
});
document.addEventListener("DOMContentLoaded", () => {
  const slideshow = document.getElementById("folklifeSlideshow");
  if (!slideshow) return; // 页面上没有轮播就跳过

  const slides = slideshow.querySelectorAll(".slide");
  const prevBtn = document.getElementById("slidePrev");
  const nextBtn = document.getElementById("slideNext");
  const dotsContainer = document.getElementById("slideDots");

  let currentIndex = 0;
  const total = slides.length;
  const autoPlayDelay = 3500; // 自动切换间隔（毫秒），按需要调整
  let timer = null;

  // 生成小圆点
  slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll(".dot");

  // 切换到指定索引
  function goToSlide(index) {
    currentIndex = (index + total) % total;
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // 按钮事件
  nextBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoPlay();
  });

  // 自动播放
  function startAutoPlay() {
    timer = setInterval(nextSlide, autoPlayDelay);
  }

  function stopAutoPlay() {
    clearInterval(timer);
  }

  function restartAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  // 鼠标悬停暂停，移开继续
  slideshow.addEventListener("mouseenter", stopAutoPlay);
  slideshow.addEventListener("mouseleave", startAutoPlay);

  // 启动
  startAutoPlay();
});

document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================
  // 1. 原有功能：向下箭头滚动
  // ==========================================
  const scrollDown = document.getElementById("scrollDown");
  if (scrollDown) {
    scrollDown.addEventListener("click", () => {
      const currentSection = scrollDown.closest("section");
      let targetSection = currentSection ? currentSection.nextElementSibling : null; // 改名为 targetSection 避免冲突

      while (targetSection && targetSection.tagName !== "SECTION") {
        targetSection = targetSection.nextElementSibling;
      }

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }
    });
  }

  // ==========================================
  // 2. 新增功能：首页 EXPLORE HERITAGE 按钮跳转
  // ==========================================
  const heroBtn = document.querySelector('.btn-hero');
  const introSection = document.querySelector('.section-intro'); // 改名为 introSection 避免冲突

  if (heroBtn && introSection) {
    heroBtn.addEventListener('click', function(e) {
      e.preventDefault(); // 阻止默认跳转
      console.log('按钮被点击了！准备滚动...');
      introSection.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    console.log('没找到按钮或目标区域，请检查类名！');
  }

});