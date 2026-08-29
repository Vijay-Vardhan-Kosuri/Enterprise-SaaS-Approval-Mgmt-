const requests = [
  { id: 'APR-1048', title: 'Q3 marketing software renewal', requester: 'Sofia Bennett', initials: 'SB', type: 'Purchase request', submitted: 'Today, 9:42 AM', status: 'pending', amount: '$18,240.00', policy: 'Software spend > $10,000' },
  { id: 'APR-1047', title: 'Production database access', requester: 'Marcus Chen', initials: 'MC', type: 'Access request', submitted: 'Today, 8:18 AM', status: 'pending', amount: '—', policy: 'Privileged access' },
  { id: 'APR-1046', title: 'Contract: Brightstar Consulting', requester: 'Olivia Park', initials: 'OP', type: 'Contract review', submitted: 'Yesterday, 4:36 PM', status: 'pending', amount: '$45,000.00', policy: 'Legal review required' },
  { id: 'APR-1045', title: 'Team offsite expense', requester: 'Daniel Ruiz', initials: 'DR', type: 'Expense approval', submitted: 'Yesterday, 2:10 PM', status: 'pending', amount: '$6,800.00', policy: 'Expense > $5,000' },
  { id: 'APR-1044', title: 'New laptop for design team', requester: 'Amara Okafor', initials: 'AO', type: 'Purchase request', submitted: 'Aug 26, 2026', status: 'approved', amount: '$3,600.00', policy: 'IT equipment' },
  { id: 'APR-1043', title: 'Customer data export', requester: 'Ethan Wilson', initials: 'EW', type: 'Access request', submitted: 'Aug 26, 2026', status: 'approved', amount: '—', policy: 'Data export review' },
  { id: 'APR-1042', title: 'Conference sponsorship', requester: 'Priya Shah', initials: 'PS', type: 'Purchase request', submitted: 'Aug 25, 2026', status: 'rejected', amount: '$12,000.00', policy: 'Marketing budget' },
  { id: 'APR-1041', title: 'Vendor NDA: Heliotrope', requester: 'Noah Kim', initials: 'NK', type: 'Contract review', submitted: 'Aug 24, 2026', status: 'pending', amount: '—', policy: 'Legal review required' },
  { id: 'APR-1040', title: 'Travel to customer summit', requester: 'Grace Taylor', initials: 'GT', type: 'Expense approval', submitted: 'Aug 23, 2026', status: 'approved', amount: '$2,140.00', policy: 'Travel spend' },
  { id: 'APR-1039', title: 'Workspace admin access', requester: 'Liam Jones', initials: 'LJ', type: 'Access request', submitted: 'Aug 22, 2026', status: 'pending', amount: '—', policy: 'Privileged access' },
  { id: 'APR-1038', title: 'Analytics platform expansion', requester: 'Mia Patel', initials: 'MP', type: 'Purchase request', submitted: 'Aug 21, 2026', status: 'pending', amount: '$9,850.00', policy: 'Software spend > $5,000' },
  { id: 'APR-1037', title: 'Temporary contractor onboarding', requester: 'Lucas Meyer', initials: 'LM', type: 'Access request', submitted: 'Aug 20, 2026', status: 'rejected', amount: '—', policy: 'Identity review' },
];

const $ = (selector) => document.querySelector(selector);
let activeFilter = 'all';
let selectedStatus = 'all';
let selectedType = 'all';

function visibleRequests() {
  return requests.filter((request) => (activeFilter === 'all' || request.status === activeFilter) && (selectedStatus === 'all' || request.status === selectedStatus) && (selectedType === 'all' || request.type === selectedType));
}

function renderTable() {
  const list = visibleRequests();
  $('#requestRows').innerHTML = list.map((request) => `<tr data-id="${request.id}"><td><span class="request-name">${request.title}</span><span class="request-id">${request.id}</span></td><td><span class="person"><span class="avatar">${request.initials}</span>${request.requester}</span></td><td><span class="type-pill">${request.type}</span></td><td>${request.submitted}</td><td><span class="status-pill ${request.status}">${request.status[0].toUpperCase() + request.status.slice(1)}</span></td><td><button class="row-menu" aria-label="Open ${request.title}">⋮</button></td></tr>`).join('') || '<tr><td colspan="6" class="empty-state">No requests match these filters.</td></tr>';
  $('#resultText').textContent = `Showing ${list.length ? 1 : 0}–${list.length} of ${activeFilter === 'all' ? 28 : list.length} requests`;
  $('#pendingBadge').textContent = requests.filter((item) => item.status === 'pending').length;
  $('#metricPending').textContent = requests.filter((item) => item.status === 'pending').length;
  $('#pendingCount').textContent = requests.filter((item) => item.status === 'pending').length;
  $('#allCount').textContent = 28;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2800);
}

function openDetail(id) {
  const request = requests.find((item) => item.id === id);
  if (!request) return;
  $('#detailContent').innerHTML = `<div class="detail-head"><div><p class="eyebrow">${request.id}</p><h2>${request.title}</h2><p class="detail-meta">Submitted by ${request.requester} · ${request.submitted}</p></div><button class="icon-button close-detail" aria-label="Close">×</button></div><div class="detail-grid"><div><small>Request type</small><strong>${request.type}</strong></div><div><small>Amount</small><strong>${request.amount}</strong></div><div><small>Matched policy</small><strong>${request.policy}</strong></div><div><small>Current status</small><span class="status-pill ${request.status}">${request.status}</span></div></div><p class="detail-meta">This request has been routed according to the applicable approval policy. Your decision and comments will be recorded in the immutable audit trail.</p>${request.status === 'pending' ? '<div class="detail-actions"><button class="danger-button" data-decision="rejected">Reject</button><button class="primary-button" data-decision="approved">Approve request</button></div>' : '<div class="detail-actions"><button class="secondary-button close-detail">Close</button></div>'}`;
  $('#detailDialog').showModal();
}

function menuFilter(button, options, onPick) {
  const optionText = window.prompt(`${button.textContent.trim()}\n\nChoose: ${options.join(', ')}`, options[0]);
  if (!optionText) return;
  const match = options.find((option) => option.toLowerCase() === optionText.toLowerCase());
  if (match) onPick(match);
}

document.addEventListener('click', (event) => {
  const row = event.target.closest('tr[data-id]');
  if (row) openDetail(row.dataset.id);
  if (event.target.closest('.close-detail')) $('#detailDialog').close();
  const decision = event.target.dataset.decision;
  if (decision) {
    const id = $('#detailContent .eyebrow').textContent;
    const request = requests.find((item) => item.id === id);
    request.status = decision;
    $('#detailDialog').close();
    renderTable();
    showToast(`Request ${decision}. The audit trail has been updated.`);
  }
});

document.querySelectorAll('.tab').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
  tab.classList.add('active');
  activeFilter = tab.dataset.filter;
  renderTable();
}));

$('#newRequest').addEventListener('click', () => $('#requestDialog').showModal());
$('#submitRequest').addEventListener('click', (event) => {
  const title = $('#requestTitle').value.trim();
  if (!title) { event.preventDefault(); $('#requestTitle').focus(); return; }
  const type = $('#requestType').value;
  requests.unshift({ id: `APR-${1049 + requests.length}`, title, requester: 'Maya Lin', initials: 'ML', type, submitted: 'Just now', status: 'pending', amount: $('#requestAmount').value ? `$${Number($('#requestAmount').value).toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '—', policy: 'Default review policy' });
  $('#requestTitle').value = ''; $('#requestAmount').value = ''; $('#requestJustification').value = '';
  activeFilter = 'all'; document.querySelector('[data-filter="all"]').click(); renderTable(); showToast('Request submitted and routed to approvers.');
});

$('#searchButton').addEventListener('click', () => { $('#searchDialog').showModal(); $('#searchInput').focus(); renderSearch(''); });
$('#searchInput').addEventListener('input', (event) => renderSearch(event.target.value));
$('#searchResults').addEventListener('click', (event) => { const result = event.target.closest('[data-id]'); if (result) { $('#searchDialog').close(); openDetail(result.dataset.id); } });
function renderSearch(query) { const normalized = query.toLowerCase(); const results = requests.filter((item) => `${item.id} ${item.title} ${item.requester}`.toLowerCase().includes(normalized)); $('#searchResults').innerHTML = results.map((item) => `<div class="search-result" data-id="${item.id}"><span><strong>${item.title}</strong><small class="request-id">${item.id} · ${item.requester}</small></span><span class="status-pill ${item.status}">${item.status}</span></div>`).join('') || '<div class="search-result">No matching approvals found.</div>'; }
$('#statusFilter').addEventListener('click', () => menuFilter($('#statusFilter'), ['All', 'Pending', 'Approved', 'Rejected'], (value) => { selectedStatus = value.toLowerCase(); $('#statusFilter').innerHTML = `☷ ${value} <span>⌄</span>`; renderTable(); }));
$('#typeFilter').addEventListener('click', () => menuFilter($('#typeFilter'), ['All', 'Purchase request', 'Access request', 'Contract review', 'Expense approval'], (value) => { selectedType = value === 'All' ? 'all' : value; $('#typeFilter').innerHTML = `⌘ ${value} <span>⌄</span>`; renderTable(); }));
$('#moreFilter').addEventListener('click', () => showToast('More filters are available in the policy workspace.'));
$('#sortButton').addEventListener('click', () => { requests.reverse(); $('#sortButton').innerHTML = '↕ Oldest first <span>⌄</span>'; renderTable(); });
$('#menuButton').addEventListener('click', () => $('.sidebar').classList.toggle('open'));
document.addEventListener('keydown', (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#searchButton').click(); } });
renderTable();
