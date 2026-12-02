// View: Invoicing & Milestone Project Billing (Feature 17)
// Sentirx OS - Phase 2 (80% Milestone)

window.InvoicesView = {
  selectedStatus: 'All',

  render(state) {
    const invoices = state.invoices || [];
    const filtered = this.selectedStatus === 'All'
      ? invoices
      : invoices.filter(i => i.status.toLowerCase() === this.selectedStatus.toLowerCase());

    const totalBilled = invoices.reduce((acc, i) => acc + (Number(i.amount) || 0), 0);
    const paidAmount = invoices.filter(i => i.status === 'Paid').reduce((acc, i) => acc + (Number(i.amount) || 0), 0);
    const pendingAmount = invoices.filter(i => i.status !== 'Paid').reduce((acc, i) => acc + (Number(i.amount) || 0), 0);
    const totalHours = invoices.reduce((acc, i) => acc + (Number(i.hoursLogged) || 0), 0);

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Project Invoicing & Milestone Billing</h1>
              <span class="badge badge-info">Financial Operations</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Auditable billing automatically compiled from completed project milestone tickets and approved timesheets.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="InvoicesView.exportCsv()">
              <span class="material-symbols-outlined" style="font-size: 16px;">download</span>
              Export Ledger
            </button>
            <button class="btn btn-primary btn-sm" onclick="InvoicesView.openNewInvoiceModal()">
              <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
              Generate Milestone Invoice
            </button>
          </div>
        </div>

        <!-- Telemetry Financial Overview -->
        <div class="metric-grid">
          <div class="metric-card">
            <span class="metric-label">Total Invoiced Volume</span>
            <span class="metric-value">₹${totalBilled.toLocaleString()}</span>
            <span class="metric-delta positive">${invoices.length} Invoices Across 3 Projects</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Collected Revenue</span>
            <span class="metric-value" style="color: #10b981;">₹${paidAmount.toLocaleString()}</span>
            <span class="metric-delta positive">${((paidAmount / (totalBilled || 1)) * 100).toFixed(0)}% Realization Rate</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Pending / In-Transit</span>
            <span class="metric-value" style="color: #2563eb;">₹${pendingAmount.toLocaleString()}</span>
            <span class="metric-delta" style="color: var(--text-muted);">Net 15 Terms</span>
          </div>
          <div class="metric-card">
            <span class="metric-label">Engineering Hours Billed</span>
            <span class="metric-value">${totalHours}h</span>
            <span class="metric-delta positive">Average ₹1,520/hr Realized</span>
          </div>
        </div>

        <!-- Filter Tabs -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn ${this.selectedStatus === 'All' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="InvoicesView.filterBy('All')">All Invoices</button>
            <button class="btn ${this.selectedStatus === 'Paid' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="InvoicesView.filterBy('Paid')">Paid / Reconciled</button>
            <button class="btn ${this.selectedStatus === 'Issued' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="InvoicesView.filterBy('Issued')">Issued / Awaiting Payment</button>
            <button class="btn ${this.selectedStatus === 'Draft' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="InvoicesView.filterBy('Draft')">Draft</button>
          </div>
          <span style="font-size: 12.5px; color: var(--text-muted);">
            Showing ${filtered.length} invoice records
          </span>
        </div>

        <!-- Invoices Table / Card Ledger -->
        <div class="card" style="padding: 0; overflow: hidden;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;">
            <thead>
              <tr style="background: var(--surface); border-bottom: 1px solid var(--border); font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">
                <th style="padding: 14px 18px;">Invoice ID & Milestone</th>
                <th style="padding: 14px 18px;">Client & Project</th>
                <th style="padding: 14px 18px;">Billed Hours</th>
                <th style="padding: 14px 18px;">Amount (INR)</th>
                <th style="padding: 14px 18px;">Due Date</th>
                <th style="padding: 14px 18px;">Status</th>
                <th style="padding: 14px 18px; text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(i => `
                <tr style="border-bottom: 1px solid var(--border-subtle); transition: background 0.15s ease;" onmouseover="this.style.background='var(--surface)'" onmouseout="this.style.background='transparent'">
                  <td style="padding: 14px 18px;">
                    <div style="font-weight: 700; color: var(--text-main); font-family: monospace;">${i.id}</div>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${i.milestone}</div>
                  </td>
                  <td style="padding: 14px 18px;">
                    <div style="font-weight: 600; color: var(--text-main);">${i.clientName}</div>
                    <div style="font-size: 11.5px; color: var(--primary);">${i.projectCode} · ${i.projectName}</div>
                  </td>
                  <td style="padding: 14px 18px;">
                    <span style="font-weight: 600;">${i.hoursLogged}h</span>
                    <span style="font-size: 11px; color: var(--text-muted);">@ ₹${i.hourlyRate}/h</span>
                  </td>
                  <td style="padding: 14px 18px;">
                    <div style="font-weight: 800; font-size: 14px; color: var(--text-main);">₹${Number(i.amount).toLocaleString()}</div>
                    ${i.paymentMethod ? `<div style="font-size: 10.5px; color: var(--text-muted);">${i.paymentMethod}</div>` : ''}
                  </td>
                  <td style="padding: 14px 18px; color: var(--text-muted);">
                    ${i.dueDate || 'Upon Receipt'}
                  </td>
                  <td style="padding: 14px 18px;">
                    <span class="badge ${i.status === 'Paid' ? 'badge-success' : i.status === 'Issued' ? 'badge-info' : 'badge-neutral'}" style="font-weight: 700;">
                      ${i.status}
                    </span>
                  </td>
                  <td style="padding: 14px 18px; text-align: right;">
                    ${i.status !== 'Paid' ? `
                      <button class="btn btn-primary btn-sm" onclick="SentirxStore.markInvoicePaid('${i.id}')">
                        Mark Paid ✓
                      </button>
                    ` : `
                      <button class="btn btn-ghost btn-sm" onclick="InvoicesView.openReceiptModal('${i.id}')" title="View Receipt">
                        <span class="material-symbols-outlined" style="font-size: 16px;">receipt_long</span>
                        Receipt
                      </button>
                    `}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  filterBy(status) {
    this.selectedStatus = status;
    SentirxStore.notify();
  },

  openNewInvoiceModal() {
    const projects = SentirxStore.state.projects || [];
    const modalHtml = `
      <div class="modal-dialog">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="material-symbols-outlined" style="color: var(--primary);">request_quote</span>
            <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Generate Milestone Invoice</h3>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Select Project &amp; Client</label>
            <select id="invProjectSelect" class="form-select">
              ${projects.length > 0 ? projects.map(p => `
                <option value="${p.id}" data-client="${p.client || 'Enterprise Client'}" data-name="${p.name}">${p.id}: ${p.name} (${p.client || 'Client'})</option>
              `).join('') : `<option value="PRJ-101" data-client="ABC Roasting Co" data-name="The Daily Roast">PRJ-101: The Daily Roast (ABC Roasting Co)</option>`}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Milestone Title</label>
            <input type="text" id="invMilestoneInput" class="form-input" value="Milestone 3: Production Rollout & Load Testing" placeholder="e.g. Milestone 2: Payment Integration">
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">Milestone Amount (INR)</label>
              <input type="number" id="invAmountInput" class="form-input" value="150000">
            </div>
            <div class="form-group">
              <label class="form-label">Billed Hours</label>
              <input type="number" id="invHoursInput" class="form-input" value="90">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Payment Due Date</label>
            <input type="date" id="invDueDateInput" class="form-input" value="2024-11-20">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
          <button class="btn btn-primary btn-sm" onclick="InvoicesView.executeCreateInvoice()">
            Issue Invoice & Notify Client
          </button>
        </div>
      </div>
    `;

    SentirxStore.openModal('customModal', { html: modalHtml });
  },

  async executeCreateInvoice() {
    const projSelect = document.getElementById('invProjectSelect');
    const selectedOption = projSelect.options[projSelect.selectedIndex];
    const projectCode = selectedOption.value;
    const clientName = selectedOption.getAttribute('data-client');
    const projectName = selectedOption.getAttribute('data-name');
    const milestone = document.getElementById('invMilestoneInput').value;
    const amount = Number(document.getElementById('invAmountInput').value) || 150000;
    const hours = Number(document.getElementById('invHoursInput').value) || 80;
    const dueDate = document.getElementById('invDueDateInput').value;

    await SentirxStore.createInvoice({
      projectCode,
      projectName,
      clientName,
      milestone,
      amount,
      hoursLogged: hours,
      hourlyRate: 1500,
      dueDate
    });
  },

  exportCsv() {
    const invs = SentirxStore.state.invoices || [];
    const header = ['InvoiceID', 'ProjectCode', 'Client', 'Milestone', 'Hours', 'AmountINR', 'Status', 'DueDate'];
    const rows = invs.map(i => [i.id, i.projectCode, `"${i.clientName}"`, `"${i.milestone}"`, i.hoursLogged, i.amount, i.status, i.dueDate || ''].join(','));
    const csv = [header.join(','), ...rows].join('\n');
    if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && URL.createObjectURL) {
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sentirx_invoices.csv';
      document.body.appendChild && document.body.appendChild(a);
      a.click && a.click();
    }
    SentirxStore.showToast(`✓ Exported ${invs.length} invoice records to CSV`);
  },

  openReceiptModal(invoiceId) {
    const inv = (SentirxStore.state.invoices || []).find(i => i.id === invoiceId);
    if (!inv) return;
    const html = `
      <div class="modal-dialog">
        <div class="modal-header">
          <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Payment Receipt — ${inv.id}</h3>
          <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
        </div>
        <div class="modal-body" style="font-size: 13px;">
          <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 8px; display: flex; flex-direction: column; gap: 6px;">
            <div><strong>Client:</strong> ${inv.clientName}</div>
            <div><strong>Project:</strong> ${inv.projectCode} — ${inv.projectName}</div>
            <div><strong>Milestone:</strong> ${inv.milestone}</div>
            <div><strong>Hours Billed:</strong> ${inv.hoursLogged}h @ ₹${inv.hourlyRate}/hr</div>
            <div><strong>Total Paid:</strong> <span style="font-weight: 800; color: var(--success);">₹${Number(inv.amount).toLocaleString()}</span></div>
            <div><strong>Method:</strong> ${inv.paymentMethod || 'Wire Transfer'} · <strong>Paid Date:</strong> ${inv.paymentDate || 'Verified'}</div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary btn-sm" onclick="SentirxStore.closeModal()">Done</button>
        </div>
      </div>
    `;
    SentirxStore.openModal('customModal', { html });
  }
};
