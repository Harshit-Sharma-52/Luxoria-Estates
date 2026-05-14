import { blogData } from '../data/blog.js';
import { getImageUrl } from '../utils/imageUtils.js';

export function renderBlog() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  grid.innerHTML = '';
  blogData.forEach(b => {
    const card = document.createElement('div');
    card.className = 'blog-card';
    const imgUrl = getImageUrl(b.image);
    const hasImg = imgUrl !== null && imgUrl !== '';
    card.innerHTML = `
      <div class="blog-image" style="${hasImg ? '' : 'background: ' + b.color + '; display: flex; align-items: center; justify-content: center;'}">
        ${hasImg ? `<img src="${imgUrl}" alt="${b.title}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none'">` : `<span style="font-size: 36px; opacity: 0.3;">📰</span>`}
      </div>
      <div class="blog-body">
        <div class="blog-meta">
          <span class="blog-category">${b.category}</span>
          <span>${b.date}</span>
        </div>
        <h3 class="blog-title">${b.title}</h3>
        <p class="blog-excerpt">${b.excerpt}</p>
        <a class="blog-link" href="#" onclick="viewBlogPost(${b.id}); return false;">Read More →</a>
      </div>`;
    grid.appendChild(card);
  });
}

window.viewBlogPost = function(id) {
  const post = blogData.find(b => b.id === id);
  if (!post) return;
  document.getElementById('blogModalTitle').textContent = post.title;
  document.getElementById('blogModalBody').innerHTML = `
    <div class="blog-meta" style="margin-bottom:16px;">
      <span class="blog-category">${post.category}</span>
      <span style="color:var(--text-dim);font-size:13px;margin-left:12px;">${post.date}</span>
    </div>
    ${post.image ? `<div style="border-radius:12px;overflow:hidden;margin-bottom:20px;height:300px;"><img src="${getImageUrl(post.image)}" alt="${post.title}" style="width:100%;height:100%;object-fit:cover;"></div>` : ''}
    <div style="color:var(--text-secondary);font-size:15px;line-height:1.8;">${post.content}</div>`;
  document.getElementById('blogOverlay').classList.add('active');
};

window.closeBlogPost = function() {
  document.getElementById('blogOverlay').classList.remove('active');
};
