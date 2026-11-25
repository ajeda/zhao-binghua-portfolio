const CONTACT_EMAIL = "1749780225@qq.com";
const CONTACT_PHONE = "17631239465";

function pageRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

const projectSeries = [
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
    description: "ULOOK 智能眼镜项目。作品页呈现产品外观与包装展示、电商详情页、APP 界面，以及市场调研和产品表达内容。"
  },
  {
    title: "消费等级图标与插画",
    category: "平面 / 插画",
    type: "graphic",
    coverPage: 27,
    pages: [26, 27],
    description: "消费者额度等级图标与插画练习，按原作品集页面一并呈现。"
  },
  {
    title: "食品包装设计",
    category: "包装 / 平面设计",
    type: "brand",
    coverPage: 29,
    pages: [29],
    description: "食品包装视觉练习，作品页展示不同包装方案与应用效果。"
  },
  {
    title: "马鲛鱼包装、详情页与三维",
    category: "品牌 / 电商 / 三维",
    type: "digital",
    coverPage: 28,
    pages: [28, 33, 35, 36],
    description: "马鲛鱼产品视觉项目，整合包装展示、电商详情页与三维渲染内容。"
  },
  {
    title: "海报设计精选",
    category: "平面 / 海报",
    type: "graphic",
    coverPage: 31,
    pages: [30, 31, 32],
    description: "将作品集中的独立海报集中展示，包含节日与活动视觉、摄影主题海报等作品。"
  },
  {
    title: "脑眼趣联海报系列",
    category: "平面 / 海报系列",
    type: "graphic",
    coverPage: 34,
    pages: [34],
    description: "脑眼趣联主题的系列海报，保留原作品集中的成组呈现。"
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
  }
];

const photoWorks = [
  { title: "百叶窗影", category: "摄影 / 光影", sourcePage: 57, alt: "百叶窗上的横向光影" },
  { title: "玻璃倒影", category: "摄影 / 城市", sourcePage: 57, alt: "玻璃建筑中的倒影与行人" },
  { title: "夜色站台", category: "摄影 / 夜景", sourcePage: 57, alt: "夜色中的建筑与暖色灯光" },
  { title: "城市暮色", category: "摄影 / 城市", sourcePage: 57, alt: "城市天际线与红色晚霞" },
  { title: "舞台现场", category: "摄影 / 人文", sourcePage: 57, alt: "黑白光影下的舞台与观众" },
  { title: "海边栈道", category: "摄影 / 风景", sourcePage: 57, alt: "海面、天空与海边栈道" },
  { title: "行走的人", category: "摄影 / 人文", sourcePage: 57, alt: "黑白建筑廊道中行走的人" },
  { title: "街头光影", category: "摄影 / 人像", sourcePage: 57, alt: "街头光影中的人物侧影" },
  { title: "蓝天下的建筑", category: "摄影 / 建筑", sourcePage: 57, alt: "蓝天映衬下的城市建筑" },
  { title: "绿色园区", category: "摄影 / 城市", sourcePage: 57, alt: "树木环绕的园区鸟瞰" },
  { title: "夜雾", category: "摄影 / 夜景", sourcePage: 57, alt: "灯光照亮夜间水汽" },
  { title: "室内灯影", category: "摄影 / 静物", sourcePage: 57, alt: "暖色室内灯饰与墙面" },
  { title: "自行车与倒影", category: "摄影 / 静物", sourcePage: 57, alt: "窗边自行车与玻璃倒影" },
  { title: "湖畔停留", category: "摄影 / 人文", sourcePage: 57, alt: "湖畔树影下休憩的人物" },
  { title: "街角一隅", category: "摄影 / 人文", sourcePage: 57, alt: "砖墙街角中的人物" },
  { title: "红墙下的行人", category: "摄影 / 城市", sourcePage: 57, alt: "红色建筑前经过的行人" },
  { title: "古塔夜景", category: "摄影 / 建筑", sourcePage: 57, alt: "湖面倒映亮灯的古塔" },
  { title: "建筑弧线", category: "摄影 / 建筑", sourcePage: 57, alt: "现代建筑外立面的弧形结构" },
  { title: "古建筑修缮", category: "摄影 / 建筑", sourcePage: 57, alt: "脚手架中的古建筑修缮现场" },
  { title: "城市天际线", category: "摄影 / 城市", sourcePage: 57, alt: "暮色中的城市高楼剪影" },
  { title: "穹顶空间", category: "摄影 / 建筑", sourcePage: 57, alt: "弧形穹顶与地面倒影" },
  { title: "建筑通道", category: "摄影 / 建筑", sourcePage: 57, alt: "黑白对称的建筑通道" },
  { title: "展厅一角", category: "摄影 / 人文", sourcePage: 57, alt: "观众在展厅内观看展览" },
  { title: "荷花", category: "摄影 / 花卉", sourcePage: 58, alt: "暗色荷叶间盛开的荷花" },
  { title: "檐角与蓝天", category: "摄影 / 建筑", sourcePage: 58, alt: "蓝天下的传统建筑檐角" },
  { title: "建筑空间", category: "摄影 / 建筑", sourcePage: 58, alt: "黑白几何线条构成的室内空间" },
  { title: "湖畔城市", category: "摄影 / 城市", sourcePage: 58, alt: "湖面、桥梁与远处城市" },
  { title: "花影", category: "摄影 / 花卉", sourcePage: 58, alt: "虚化光影中的黄色花朵" },
  { title: "红花", category: "摄影 / 花卉", sourcePage: 58, alt: "深色叶片间的一朵红花" },
  { title: "雏菊", category: "摄影 / 花卉", sourcePage: 58, alt: "黄色花丛中的雏菊" },
  { title: "石狮", category: "摄影 / 建筑", sourcePage: 58, alt: "蓝天背景下的石狮雕像" },
  { title: "海滩上的狗", category: "摄影 / 生活", sourcePage: 58, alt: "海滩上的一只狗" },
  { title: "高空作业", category: "摄影 / 城市", sourcePage: 58, alt: "建筑外墙上进行作业的人" },
  { title: "夜色街灯", category: "摄影 / 夜景", sourcePage: 58, alt: "夜色中亮起街灯的楼宇" },
  { title: "老街与人群", category: "摄影 / 人文", sourcePage: 58, alt: "老街建筑前经过的人群" },
  { title: "花苞", category: "摄影 / 花卉", sourcePage: 58, alt: "暗色荷叶间的粉色花苞" }
].map((photo, index) => ({
  ...photo,
  coverImage: `assets/portfolio/photos/photo-${String(index + 1).padStart(2, "0")}.webp`
}));

const photoCollection = {
  title: "个人摄影作品",
  category: "摄影 / 作品合集",
  type: "photo",
  coverPage: 56,
  photos: photoWorks,
  description: "将原作品集中的 36 张摄影作品收录在同一个合集中，每张作品都可单独浏览。"
};

const projects = [...projectSeries, photoCollection];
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

function projectImagePath(project) {
  return project.coverImage || pageImagePath(project.coverPage);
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
  button.setAttribute(
    "aria-label",
    project.type === "photo"
      ? `查看摄影作品合集：${project.title}，共 ${project.photos.length} 张`
      : `查看项目：${project.title}，${project.category}，共 ${project.pages.length} 页`
  );

  const visual = document.createElement("span");
  visual.className = "project-visual";
  visual.setAttribute("aria-hidden", "true");

  const backdrop = document.createElement("span");
  backdrop.className = "visual-backdrop";
  const image = document.createElement("img");
  image.src = projectImagePath(project);
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
  showImageError(image, `作品页面暂不可用：${project.title}`);
  backdrop.append(image);
  visual.append(backdrop);

  const tag = document.createElement("span");
  tag.className = "visual-tag";
  tag.textContent = project.type === "photo"
    ? `摄影合集 · ${project.photos.length} 张`
    : `展开查看 · ${project.pages.length} 页`;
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
  const isPhotoAlbum = project.type === "photo";
  document.querySelector("#dialog-category").textContent = isPhotoAlbum
    ? `${project.category} · ${project.photos.length} 张摄影作品`
    : `${project.category} · ${project.pages.length} 个作品页面`;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-description").textContent = project.description;
  dialogVisual.replaceChildren();
  const cover = document.createElement("img");
  cover.src = projectImagePath(project);
  cover.alt = isPhotoAlbum
    ? "个人摄影作品章节页，原作品集第 56 页"
    : `${project.title}作品主视觉，来自作品集 PDF 第 ${project.coverPage} 页`;
  showImageError(cover, `无法加载作品图片：${project.title}，请刷新页面重试`);
  dialogVisual.append(cover);

  const galleryHeading = document.createElement("p");
  galleryHeading.className = "dialog-gallery-heading";
  galleryHeading.textContent = isPhotoAlbum
    ? `摄影作品合集 · 共 ${project.photos.length} 张 · 原作品集第 57、58 页`
    : `封面单独置顶 · 其余页面按 PDF 顺序 · 共 ${project.pages.length} 页`;
  dialogGallery.classList.toggle("dialog-gallery--photography", isPhotoAlbum);
  dialogGallery.replaceChildren(galleryHeading);

  if (isPhotoAlbum) {
    project.photos.forEach(photo => {
      const figure = document.createElement("figure");
      figure.className = "dialog-page";
      const image = document.createElement("img");
      image.src = photo.coverImage;
      image.alt = photo.alt;
      image.loading = "lazy";
      image.decoding = "async";
      showImageError(image, `无法加载摄影作品「${photo.title}」，请刷新页面重试`);
      const caption = document.createElement("figcaption");
      caption.textContent = `${photo.title} · 原作品集第 ${photo.sourcePage} 页`;
      figure.append(image, caption);
      dialogGallery.append(figure);
    });
  } else {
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
  }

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
document.querySelector("#all-project-count").textContent = String(projects.length).padStart(2, "0");
renderProjects();
updateReadingProgress();
