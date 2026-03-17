/* ============================================
   Web Elements Reference — Main JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Sidebar scroll tracking ---
  const sidebarLinks = document.querySelectorAll('.sidebar-links a');
  const sections = document.querySelectorAll('.element-card[id]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sidebarLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.sidebar-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(section => observer.observe(section));

  // --- Hamburger menu ---
  const hamburger = document.querySelector('.hamburger');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');

  function toggleSidebar() {
    hamburger.classList.toggle('open');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  }

  hamburger?.addEventListener('click', toggleSidebar);
  overlay?.addEventListener('click', toggleSidebar);

  // Close sidebar on link click (mobile)
  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) toggleSidebar();
    });
  });

  // --- Copy to clipboard ---
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const snippet = btn.dataset.snippet;
      if (!snippet) return;
      navigator.clipboard.writeText(snippet).then(() => {
        btn.classList.add('copied');
        const origHTML = btn.innerHTML;
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = origHTML;
        }, 1500);
      });
    });
  });

  // --- Modal ---
  const modalOverlay = document.getElementById('modal-overlay');
  document.getElementById('modal-open')?.addEventListener('click', () => modalOverlay.classList.add('open'));
  document.getElementById('modal-close')?.addEventListener('click', () => modalOverlay.classList.remove('open'));
  document.getElementById('modal-cancel')?.addEventListener('click', () => modalOverlay.classList.remove('open'));
  document.getElementById('modal-confirm')?.addEventListener('click', () => modalOverlay.classList.remove('open'));
  modalOverlay?.addEventListener('click', e => { if (e.target === modalOverlay) modalOverlay.classList.remove('open'); });

  // --- Drawer ---
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerPanel = document.getElementById('drawer-panel');
  document.getElementById('drawer-open')?.addEventListener('click', () => {
    drawerOverlay.classList.add('open');
    drawerPanel.classList.add('open');
  });
  function closeDrawer() {
    drawerOverlay.classList.remove('open');
    drawerPanel.classList.remove('open');
  }
  document.getElementById('drawer-close')?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  // --- Tabs ---
  document.querySelectorAll('.demo-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabs = btn.closest('.demo-tabs');
      tabs.querySelectorAll('.demo-tab-btn').forEach(b => b.classList.remove('active'));
      tabs.querySelectorAll('.demo-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      tabs.querySelector(`#${btn.dataset.tab}`)?.classList.add('active');
    });
  });

  // --- Pagination ---
  document.querySelectorAll('.demo-page-btn[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.demo-pagination').querySelectorAll('.demo-page-btn[data-page]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // --- Hamburger demo ---
  const demoHamburger = document.getElementById('demo-hamburger-btn');
  const demoMobileMenu = document.getElementById('demo-mobile-menu');
  demoHamburger?.addEventListener('click', () => {
    demoHamburger.classList.toggle('open');
    demoMobileMenu.classList.toggle('open');
  });

  // --- Dropdown menu ---
  const dropdownTrigger = document.getElementById('dropdown-trigger');
  const dropdownList = document.getElementById('dropdown-list');
  dropdownTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownList.classList.toggle('open');
  });

  // --- Mega menu ---
  const megaTrigger = document.getElementById('mega-trigger');
  const megaPanel = document.getElementById('mega-panel');
  megaTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    megaPanel.classList.toggle('open');
  });

  // Close dropdowns on outside click
  document.addEventListener('click', () => {
    dropdownList?.classList.remove('open');
    megaPanel?.classList.remove('open');
  });

  // --- Back to top ---
  document.getElementById('demo-btt')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Toggle / Switch ---
  document.querySelectorAll('.demo-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('on');
      const label = toggle.nextElementSibling;
      if (label) label.textContent = toggle.classList.contains('on') ? 'On' : 'Off';
    });
  });

  // --- Slider / Range ---
  document.querySelectorAll('.demo-range').forEach(range => {
    const val = range.nextElementSibling;
    range.addEventListener('input', () => { if (val) val.textContent = range.value; });
  });

  // --- File upload drag & drop ---
  const dropzone = document.getElementById('demo-dropzone');
  if (dropzone) {
    ['dragenter', 'dragover'].forEach(evt => {
      dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.add('dragover'); });
    });
    ['dragleave', 'drop'].forEach(evt => {
      dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.remove('dragover'); });
    });
    dropzone.addEventListener('drop', e => {
      const files = e.dataTransfer.files;
      if (files.length) dropzone.querySelector('.demo-dropzone-text').textContent = `${files.length} file(s) selected`;
    });
  }

  // --- Search bar autocomplete ---
  const searchInput = document.getElementById('demo-search-input');
  const autocomplete = document.getElementById('demo-autocomplete');
  const searchItems = ['Dashboard', 'Settings', 'Profile', 'Notifications', 'Analytics', 'Reports'];
  searchInput?.addEventListener('input', () => {
    const val = searchInput.value.toLowerCase();
    if (val.length > 0) {
      const matches = searchItems.filter(i => i.toLowerCase().includes(val));
      if (matches.length) {
        autocomplete.innerHTML = matches.map(m => `<div class="demo-autocomplete-item">${m}</div>`).join('');
        autocomplete.classList.add('open');
        autocomplete.querySelectorAll('.demo-autocomplete-item').forEach(item => {
          item.addEventListener('click', () => {
            searchInput.value = item.textContent;
            autocomplete.classList.remove('open');
          });
        });
      } else {
        autocomplete.classList.remove('open');
      }
    } else {
      autocomplete.classList.remove('open');
    }
  });
  searchInput?.addEventListener('blur', () => setTimeout(() => autocomplete?.classList.remove('open'), 200));

  // --- Table sorting ---
  document.querySelectorAll('.demo-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const table = th.closest('table');
      const tbody = table.querySelector('tbody');
      const idx = Array.from(th.parentNode.children).indexOf(th);
      const rows = Array.from(tbody.querySelectorAll('tr'));
      const asc = th.dataset.dir !== 'asc';
      th.dataset.dir = asc ? 'asc' : 'desc';

      // Update arrow display
      table.querySelectorAll('.sort-arrow').forEach(a => a.textContent = '');
      th.querySelector('.sort-arrow').textContent = asc ? ' ▲' : ' ▼';

      rows.sort((a, b) => {
        let aVal = a.children[idx].textContent.trim();
        let bVal = b.children[idx].textContent.trim();
        const aNum = parseFloat(aVal.replace(/[^0-9.-]/g, ''));
        const bNum = parseFloat(bVal.replace(/[^0-9.-]/g, ''));
        if (!isNaN(aNum) && !isNaN(bNum)) return asc ? aNum - bNum : bNum - aNum;
        return asc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      });
      rows.forEach(r => tbody.appendChild(r));
    });
  });

  // --- Chip dismiss ---
  document.querySelectorAll('.demo-chip-close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.demo-chip').style.display = 'none';
    });
  });

  // --- Accordion ---
  document.querySelectorAll('.demo-accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.demo-accordion-item');
      const body = item.querySelector('.demo-accordion-body');
      const isOpen = item.classList.contains('open');

      // Close all in this accordion
      item.closest('.demo-accordion').querySelectorAll('.demo-accordion-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.demo-accordion-body').style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // --- Carousel ---
  document.querySelectorAll('.demo-carousel').forEach(carousel => {
    const track = carousel.querySelector('.demo-carousel-track');
    const slides = carousel.querySelectorAll('.demo-carousel-slide');
    const dots = carousel.querySelectorAll('.demo-carousel-dot');
    let current = 0;

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    carousel.querySelector('.demo-carousel-btn.prev')?.addEventListener('click', () => goTo(current - 1));
    carousel.querySelector('.demo-carousel-btn.next')?.addEventListener('click', () => goTo(current + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
  });

  // --- Lightbox ---
  const lightboxOverlay = document.getElementById('lightbox-overlay');
  const lightboxContent = document.getElementById('lightbox-content');
  document.querySelectorAll('.demo-gallery-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      lightboxContent.style.background = getComputedStyle(thumb).background;
      lightboxContent.textContent = thumb.textContent;
      lightboxOverlay.classList.add('open');
    });
  });
  lightboxOverlay?.addEventListener('click', () => lightboxOverlay.classList.remove('open'));

  // --- Code block copy ---
  document.querySelectorAll('.demo-codeblock-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.demo-codeblock').querySelector('pre').textContent;
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
      });
    });
  });

  // --- Toast notifications ---
  const toastContainer = document.getElementById('toast-container');
  function showToast(type, message) {
    const icons = { success: '✓', error: '✕', warning: '⚠' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type]}</span> ${message} <button class="toast-close" onclick="this.parentElement.classList.add('removing');setTimeout(()=>this.parentElement.remove(),300)">×</button>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
  window.showToast = showToast;

  // --- Alert dismiss ---
  document.querySelectorAll('.demo-alert-dismiss').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.demo-alert').style.display = 'none';
    });
  });

  // --- Progress bar animation ---
  const progressFill = document.getElementById('progress-fill');
  const progressObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        progressFill?.classList.add('animated');
      }
    });
  }, { threshold: 0.5 });
  if (progressFill) progressObs.observe(progressFill.closest('.element-card'));

  // --- Popover ---
  const popoverTrigger = document.getElementById('popover-trigger');
  const popoverContent = document.getElementById('popover-content');
  popoverTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    popoverContent.classList.toggle('open');
  });
  document.addEventListener('click', () => popoverContent?.classList.remove('open'));

  // --- Confirmation dialog ---
  const confirmOverlay = document.getElementById('confirm-overlay');
  document.getElementById('confirm-open')?.addEventListener('click', () => confirmOverlay.classList.add('open'));
  document.getElementById('confirm-cancel')?.addEventListener('click', () => confirmOverlay.classList.remove('open'));
  document.getElementById('confirm-yes')?.addEventListener('click', () => {
    confirmOverlay.classList.remove('open');
    showToast('success', 'Action confirmed!');
  });
  confirmOverlay?.addEventListener('click', e => { if (e.target === confirmOverlay) confirmOverlay.classList.remove('open'); });

  // --- Ripple effect ---
  document.querySelectorAll('.demo-ripple-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
      ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // --- Transitions ---
  document.querySelectorAll('.demo-transition-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.nextElementSibling;
      if (target) target.classList.toggle('hidden');
    });
  });

  // --- Scroll animations (in demo box) ---
  const scrollBox = document.getElementById('scroll-anim-box');
  if (scrollBox) {
    const scrollItems = scrollBox.querySelectorAll('.demo-scroll-item');
    const scrollObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { root: scrollBox, threshold: 0.3 });
    scrollItems.forEach(item => scrollObs.observe(item));
  }

  // --- Drag and drop ---
  const dndList = document.getElementById('dnd-list');
  if (dndList) {
    let dragItem = null;
    dndList.querySelectorAll('.demo-dnd-item').forEach(item => {
      item.setAttribute('draggable', 'true');
      item.addEventListener('dragstart', () => {
        dragItem = item;
        setTimeout(() => item.classList.add('dragging'), 0);
      });
      item.addEventListener('dragend', () => {
        item.classList.remove('dragging');
        dndList.querySelectorAll('.demo-dnd-item').forEach(i => i.classList.remove('drag-over'));
        dragItem = null;
      });
      item.addEventListener('dragover', e => {
        e.preventDefault();
        if (item !== dragItem) item.classList.add('drag-over');
      });
      item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
      item.addEventListener('drop', e => {
        e.preventDefault();
        item.classList.remove('drag-over');
        if (dragItem && item !== dragItem) {
          const items = Array.from(dndList.children);
          const dragIdx = items.indexOf(dragItem);
          const dropIdx = items.indexOf(item);
          if (dragIdx < dropIdx) item.after(dragItem);
          else item.before(dragItem);
        }
      });
    });
  }

  // --- Infinite scroll ---
  const infiniteWrap = document.getElementById('infinite-scroll-wrap');
  if (infiniteWrap) {
    let itemCount = 10;
    infiniteWrap.addEventListener('scroll', () => {
      if (infiniteWrap.scrollTop + infiniteWrap.clientHeight >= infiniteWrap.scrollHeight - 20) {
        const loading = infiniteWrap.querySelector('.demo-infinite-loading');
        if (loading) loading.style.display = 'block';
        setTimeout(() => {
          for (let i = 0; i < 5; i++) {
            itemCount++;
            const el = document.createElement('div');
            el.className = 'demo-infinite-item';
            el.textContent = `Item ${itemCount}`;
            infiniteWrap.insertBefore(el, loading);
          }
          if (itemCount >= 30) loading.style.display = 'none';
        }, 600);
      }
    });
  }

  // --- Counter animation ---
  const counterSection = document.getElementById('counter-animation');
  if (counterSection) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counterSection.querySelectorAll('.demo-counter-value').forEach(el => {
            const target = parseInt(el.dataset.target);
            const suffix = el.dataset.suffix || '';
            let current = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.textContent = current.toLocaleString() + suffix;
            }, 25);
          });
          counterObs.unobserve(counterSection);
        }
      });
    }, { threshold: 0.5 });
    counterObs.observe(counterSection);
  }

  // --- Dark/Light toggle demo ---
  const themeToggle = document.getElementById('theme-demo-toggle');
  const themeArea = document.getElementById('theme-demo-area');
  themeToggle?.addEventListener('click', () => {
    themeToggle.classList.toggle('on');
    const isLight = themeToggle.classList.contains('on');
    themeArea.className = 'demo-theme-area ' + (isLight ? 'light' : 'dark');
    themeArea.querySelector('strong').textContent = isLight ? 'Light Mode' : 'Dark Mode';
  });

  // --- Sidebar category collapse ---
  document.querySelectorAll('.sidebar-category-title').forEach(title => {
    title.addEventListener('click', () => {
      const links = title.nextElementSibling;
      const isCollapsed = links.style.maxHeight === '0px';
      links.style.maxHeight = isCollapsed ? links.scrollHeight + 'px' : '0px';
    });
  });

  // Initialize sidebar link heights
  document.querySelectorAll('.sidebar-links').forEach(links => {
    links.style.maxHeight = links.scrollHeight + 'px';
  });

});
