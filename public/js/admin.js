/* Harshit Lifts — Admin Console Controller */
(function () {
  'use strict';
  const toast = window.hlToast || ((m) => alert(m));

  // Tab switching
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const panels = document.querySelectorAll('[data-admin-panel]');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.adminTab;
      tabBtns.forEach((b) => {
        b.classList.remove('bg-ember', 'text-white');
        b.classList.add('bg-steel', 'border', 'border-white/10', 'text-ash');
      });
      btn.classList.add('bg-ember', 'text-white');
      btn.classList.remove('bg-steel', 'border', 'border-white/10', 'text-ash');
      panels.forEach((p) => p.classList.toggle('hidden', p.dataset.adminPanel !== target));
    });
  });

  // Supplements Form (Add / Edit)
  const suppForm = document.getElementById('admin-supp-form');
  const suppTitle = document.getElementById('supp-form-title');
  const suppSubmit = document.getElementById('supp-submit-btn');
  const suppReset = document.getElementById('supp-reset-btn');
  const suppIdInput = document.getElementById('supp-id');

  function resetSuppForm() {
    if (!suppForm) return;
    suppForm.reset();
    suppIdInput.value = '';
    suppTitle.textContent = 'Add New Supplement';
    suppSubmit.textContent = 'Save Supplement';
    suppReset.classList.add('hidden');
  }

  suppReset?.addEventListener('click', resetSuppForm);

  suppForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(suppForm).entries());
    raw.is_featured = suppForm.querySelector('[name="is_featured"]').checked ? 1 : 0;
    const isEdit = Boolean(raw.id);
    const url = isEdit ? `/api/admin/supplements/${raw.id}` : '/api/admin/supplements';
    const res = await fetch(url, {
      method: isEdit ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(raw)
    });
    const json = await res.json();
    if (!res.ok) return toast(json.error || 'Failed to save supplement', 'error');
    toast(isEdit ? 'Supplement updated!' : 'Supplement added!');
    setTimeout(() => window.location.reload(), 450);
  });

  document.querySelectorAll('.edit-supp-btn').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      const res = await fetch(`/api/supplements/${id}`);
      if (!res.ok) return toast('Failed to load supplement', 'error');
      const s = await res.json();
      suppIdInput.value = s.id;
      ['name', 'category', 'mrp', 'price', 'stock', 'weight', 'servings', 'serving_size', 'image', 'tagline', 'flavors', 'badge', 'short_desc', 'ingredients'].forEach((k) => {
        const el = suppForm.querySelector(`[name="${k}"]`);
        if (el) el.value = s[k] ?? '';
      });
      suppForm.querySelector('[name="is_featured"]').checked = Boolean(s.is_featured);
      suppTitle.textContent = `Editing: ${s.name}`;
      suppSubmit.textContent = 'Update Supplement';
      suppReset.classList.remove('hidden');
      suppForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    })
  );

  document.querySelectorAll('.del-supp-btn').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Delete this supplement from the catalog?')) return;
      const res = await fetch(`/api/admin/supplements/${btn.dataset.id}`, { method: 'DELETE' });
      if (!res.ok) return toast('Delete failed', 'error');
      toast('Supplement deleted', 'info');
      setTimeout(() => window.location.reload(), 350);
    })
  );

  // Blogs Form
  document.getElementById('admin-blog-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/admin/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) return toast(json.error || 'Failed to publish blog', 'error');
    toast('SEO Blog published & added to sitemap.xml!');
    setTimeout(() => window.location.reload(), 450);
  });

  document.querySelectorAll('.del-blog-btn').forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (!confirm('Delete this blog post?')) return;
      const res = await fetch(`/api/admin/blogs/${btn.dataset.id}`, { method: 'DELETE' });
      if (!res.ok) return toast('Delete failed', 'error');
      toast('Blog deleted', 'info');
      setTimeout(() => window.location.reload(), 350);
    })
  );

  // Order Status Updater
  document.querySelectorAll('[data-order-status]').forEach((sel) =>
    sel.addEventListener('change', async () => {
      const id = sel.dataset.orderStatus;
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: sel.value })
      });
      if (!res.ok) return toast('Status update failed', 'error');
      toast(`Order status updated to ${sel.value}`);
    })
  );
})();
