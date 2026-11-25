const CONTACT_EMAIL = "1749780225@qq.com";
const CONTACT_PHONE = "17631239465";

function pageRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

const projects = [
  {
    title: "瞳太医 · 蒸汽眼罩包装升级",
    category: "品牌 / 包装",
    type: "brand",
    coverPage: 9,
    pages: pageRange(3, 11),
    description: "眼罩包装升级项目，作品页包含受众与竞品分析、方案构思、配色参考、包装刀版、包装效果及电商主图与详情页。原作品集标注的委托方：北京明上宫苑医疗科技有限公司。"
  },
  {
    title: "ULOOK 智能眼镜",
    category: "产品 / 数字体验",
    type: "digital",
    coverPage: 16,
    pages: pageRange(12, 24),
    description: "ULOOK AI 智能眼镜项目。作品页呈现产品外观与包装展示、电商详情页、APP 界面，以及市场调研和产品表达内容。"
  },
  {
    title: "平面视觉与电商作品",
    category: "平面 / 插画",
    type: "graphic",
    coverPage: 31,
    pages: [...pageRange(26, 31), 33, 34],
    description: "跨品类视觉作品选集，包含消费者等级图标、插画、商品视觉与节日/宣传海报，呈现不同的版式、插画和色彩练习。"
  },
  {
    title: "马鲛鱼详情页与三维渲染",
    category: "电商 / 三维",
    type: "digital",
    coverPage: 36,
    pages: [35, 36],
    description: "马鲛鱼手机端电商详情页与三维展示，作品页呈现产品介绍、手机页面设计及三维渲染。"
  },
  {
    title: "碰巧 · 甜品品牌视觉",
    category: "品牌 / 视觉识别",
    type: "brand",
    coverPage: 45,
    pages: pageRange(38, 47),
    description: "「碰巧 / BY CHANCE」甜品品牌视觉设计，包含标志标准、色彩与字体、标志应用、纹样、丝巾以及产品和门店物料展示。"
  },
  {
    title: "碰巧甜品 APP",
    category: "UI / APP",
    type: "digital",
    coverPage: 48,
    pages: pageRange(48, 55),
    description: "碰巧甜品 APP 项目与界面设计，作品页展示思维导图、软件概述、用户画像、调研流程、色彩与字体规范及部分页面。"
  },
  {
    title: "个人摄影作品",
    category: "摄影",
    type: "photo",
    coverPage: 57,
    pages: [32, 57, 58],
    description: "个人摄影作品节选，收录城市建筑、自然、人物与生活场景。建筑主题作品页注明所用图片由本人拍摄。"
  }
];

const grid = document.querySelector("#project-grid");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const filterStatus = document.querySelector("#filter-status");
const dialog = document.querySelector("#project-dialog");
const dialogVisual = document.querySelector("#dialog-visual");
const dialogGallery = document.querySelector("#dialog-gallery");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentFilter = "all";

function pageImagePath(pageNumber) {
  return `assets/portfolio/slides/page-${String(pageNumber).padStart(2, "0")}.webp`;
}

function showImageError(image, message) {
  image.addEventListener("error", () => {
    const notice = document.createElement("span");
    notice.className = "image-fallback";
    notice.textContent = message;
    image.replaceWith(notice);
  }, { once: true });
}

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-item reveal";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "project-card";
  button.setAttribute("aria-label", `查看项目：${project.title}，${project.category}，共 ${project.pages.length} 页`);

  const visual = document.createElement("span");
  visual.className = "project-visual";
  visual.setAttribute("aria-hidden", "true");

  const backdrop = document.createElement("span");
  backdrop.className = "visual-backdrop";
  const image = document.createElement("img");
  image.src = pageImagePath(project.coverPage);
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
  showImageError(image, `作品页面暂不可用：${project.title}`);
  backdrop.append(image);
  visual.append(backdrop);

  const tag = document.createElement("span");
  tag.className = "visual-tag";
  tag.textContent = `展开查看 · ${project.pages.length} 页`;
  visual.append(tag);

  const meta = document.createElement("span");
  meta.className = "project-meta";
  const text = document.createElement("span");
  const strong = document.createElement("strong");
  strong.textContent = project.title;
  const category = document.createElement("span");
  category.textContent = project.category;
  text.append(strong, category);
  const arrow = document.createElement("span");
  arrow.className = "project-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  meta.append(text, arrow);

  button.append(visual, meta);
  button.addEventListener("click", () => openProject(project));
  article.append(button);
  return article;
}

function renderProjects() {
  const visibleProjects = projects.filter(project => currentFilter === "all" || project.type === currentFilter);
  grid.replaceChildren();

  if (!visibleProjects.length) {
    const empty = document.createElement("p");
    empty.className = "no-results";
    empty.textContent = "这个分类暂时没有收录项目。";
    grid.append(empty);
    return;
  }

  visibleProjects.forEach(project => {
    const card = createProjectCard(project);
    grid.append(card);
    if (!reducedMotion) observeReveal(card);
  });
  filterStatus.textContent = currentFilter === "all"
    ? `显示全部 ${visibleProjects.length} 个项目`
    : `显示 ${visibleProjects.length} 个${filterButtons.find(button => button.dataset.filter === currentFilter).textContent.trim()}项目`;
}

function openProject(project) {
  document.querySelector("#dialog-category").textContent = `${project.category} · ${project.pages.length} 个作品页面`;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  dialogVisual.replaceChildren();
  const cover = document.createElement("img");
  cover.src = pageImagePath(project.coverPage);
  cover.alt = `${project.title}作品主视觉，来自作品集 PDF 第 ${project.coverPage} 页`;
  showImageError(cover, `无法加载项目主视觉：${project.title}`);
  dialogVisual.append(cover);

  const galleryHeading = document.createElement("p");
  galleryHeading.className = "dialog-gallery-heading";
  galleryHeading.textContent = `封面单独置顶 · 其余页面按 PDF 顺序 · 共 ${project.pages.length} 页`;
  dialogGallery.replaceChildren(galleryHeading);

  project.pages
    .filter(pageNumber => pageNumber !== project.coverPage)
    .forEach(pageNumber => {
      const figure = document.createElement("figure");
      figure.className = "dialog-page";
      const image = document.createElement("img");
      image.src = pageImagePath(pageNumber);
      image.alt = `${project.title}，原作品集第 ${pageNumber} 页`;
      image.loading = "lazy";
      image.decoding = "async";
      showImageError(image, `原作品集第 ${pageNumber} 页暂不可用`);
      const caption = document.createElement("figcaption");
      caption.textContent = `原作品集 · P${String(pageNumber).padStart(2, "0")}`;
      figure.append(image, caption);
      dialogGallery.append(figure);
    });

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function observeReveal(element) {
  if (!revealObserver) {
    element.classList.add("is-visible");
    return;
  }
  revealObserver.observe(element);
}

const revealObserver = !reducedMotion && "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" })
  : null;

if (!reducedMotion) {
  document.querySelectorAll(".reveal").forEach(observeReveal);
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects();
  });
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const stage = document.querySelector("#art-stage");
const designObject = document.querySelector("#design-object");
let rotationX = -8;
let rotationY = 17;
let dragStart = null;

function applyRotation() {
  designObject.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
}

function normalizeRotation() {
  rotationX = Math.max(-35, Math.min(35, rotationX));
  rotationY = ((rotationY + 180) % 360 + 360) % 360 - 180;
  applyRotation();
}

stage.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  dragStart = { x: event.clientX, y: event.clientY, rotationX, rotationY };
  stage.setPointerCapture(event.pointerId);
});

stage.addEventListener("pointermove", event => {
  if (dragStart) {
    rotationY = dragStart.rotationY + (event.clientX - dragStart.x) * .48;
    rotationX = dragStart.rotationX - (event.clientY - dragStart.y) * .35;
    normalizeRotation();
  } else if (event.pointerType === "mouse" && !reducedMotion) {
    const bounds = stage.getBoundingClientRect();
    rotationY = 17 + ((event.clientX - bounds.left) / bounds.width - .5) * 13;
    rotationX = -8 - ((event.clientY - bounds.top) / bounds.height - .5) * 9;
    applyRotation();
  }
});

function stopDragging(event) {
  dragStart = null;
  if (event && stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
}
stage.addEventListener("pointerup", stopDragging);
stage.addEventListener("pointercancel", stopDragging);
stage.addEventListener("lostpointercapture", () => { dragStart = null; });

stage.addEventListener("keydown", event => {
  const step = event.shiftKey ? 14 : 7;
  if (event.key === "ArrowLeft") rotationY -= step;
  else if (event.key === "ArrowRight") rotationY += step;
  else if (event.key === "ArrowUp") rotationX -= step;
  else if (event.key === "ArrowDown") rotationX += step;
  else return;
  event.preventDefault();
  normalizeRotation();
});

document.querySelector("#rotate-left").addEventListener("click", () => { rotationY -= 18; normalizeRotation(); });
document.querySelector("#rotate-right").addEventListener("click", () => { rotationY += 18; normalizeRotation(); });
document.querySelector("#rotate-reset").addEventListener("click", () => { rotationX = -8; rotationY = 17; applyRotation(); });

const progress = document.querySelector(".reading-progress span");
let scrollTicking = false;
function updateReadingProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
  scrollTicking = false;
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateReadingProgress);
    scrollTicking = true;
  }
}, { passive: true });

if (window.matchMedia("(pointer: fine)").matches && !reducedMotion) {
  const cursor = document.querySelector(".cursor-orbit");
  document.body.classList.add("has-custom-cursor");
  window.addEventListener("pointermove", event => {
    cursor.style.transform = `translate3d(${event.clientX - 15}px, ${event.clientY - 15}px, 0)`;
  }, { passive: true });
  document.addEventListener("pointerover", event => {
    if (event.target.closest("a, button")) cursor.classList.add("is-hot");
  });
  document.addEventListener("pointerout", event => {
    if (event.target.closest("a, button")) cursor.classList.remove("is-hot");
  });
}

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("作品合作咨询")}`;
document.querySelector("#contact-cta").href = mailto;
document.querySelector("#contact-email").href = mailto;
document.querySelector("#contact-phone").href = `tel:${CONTACT_PHONE}`;

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProjects();
updateReadingProgress();
