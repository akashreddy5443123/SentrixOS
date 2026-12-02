// View: Decision Inbox (Human-in-the-Loop AI Hub)

window.DecisionsView = {
  tab: 'pending', // 'pending' or 'history'

  render(state) {
    const { decisions } = state;
    const pending = decisions.filter(d => d.status === 'Pending');
    const history = decisions.filter(d => d.status !== 'Pending');

    return `
      <div class="content-canvas">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Decision Inbox</h1>
              <span class="badge badge-warning">${pending.length} Pending Approval</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Every autonomous AI recommendation lands here for manager or founder sign-off. Nothing auto-commits without review.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn ${this.tab === 'pending' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="DecisionsView.setTab('pending')">
              Pending (${pending.length})
            </button>
            <button class="btn ${this.tab === 'history' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="DecisionsView.setTab('history')">
              Actioned History (${history.length})
            </button>
          </div>
        </div>

        ${this.tab === 'pending' ? this.renderPendingList(pending) : this.renderHistoryList(history)}
      </div>
    `;
  },

  setTab(tab) {
    this.tab = tab;
    SentirxStore.notify();
  },

  renderPendingList(items) {
    if (items.length === 0) {
      return `
        <div class="card" style="padding: 48px; text-align: center; align-items: center;">
          <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--success-bg); color: var(--success); display: flex; align-items: center; justify-content: center; margin-bottom: 12px;">
            <span class="material-symbols-outlined" style="font-size: 28px;">task_alt</span>
          </div>
          <h3 style="font-size: 18px; font-weight: 700; margin: 0 0 4px 0;">Inbox Zero: All caught up!</h3>
          <p style="font-size: 13.5px; color: var(--text-muted); max-width: 420px; margin: 0;">
            There are no pending AI recommendations requiring operational or resourcing sign-off right now.
          </p>
        </div>
      `;
    }

    return `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${items.map(dec => `
          <div class="card" style="border-left: 4px solid ${dec.urgency === 'High' ? 'var(--danger)' : 'var(--primary)'}; padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; flex-wrap: wrap; gap: 10px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <span class="badge ${dec.type === 'Resourcing' ? 'badge-ai' : dec.type === 'Budget' ? 'badge-success' : 'badge-info'}">
                  ${dec.type}
                </span>
                <h3 style="font-size: 16px; font-weight: 700; color: var(--text-main); margin: 0;">
                  ${dec.title}
                </h3>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 12px; color: var(--text-muted);">${dec.projectName}</span>
                <span class="badge ${dec.urgency === 'High' ? 'badge-danger' : 'badge-neutral'}">
                  ${dec.urgency} Urgency
                </span>
              </div>
            </div>

            <div class="decision-rationale-grid">
              <div>
                <div style="font-size: 11.5px; font-weight: 700; color: var(--danger); text-transform: uppercase; margin-bottom: 4px;">
                  ⚠️ Rationale & Context
                </div>
                <p style="font-size: 13px; color: var(--text-main); margin: 0;">
                  ${dec.why}
                </p>
              </div>
              <div>
                <div style="font-size: 11.5px; font-weight: 700; color: var(--primary); text-transform: uppercase; margin-bottom: 4px;">
                  ⚡ Recommendation & Impact
                </div>
                <p style="font-size: 13px; color: var(--text-main); margin: 0;">
                  ${dec.whatToDo}
                </p>
                <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px;">
                  ${dec.impact}
                </div>
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; align-items: center; gap: 10px;">
              <button class="btn btn-ghost btn-sm" onclick="SentirxStore.actOnDecision('${dec.id}', 'reject')">
                Reject
              </button>
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('reassignModal', { taskId: '${dec.actionPayload ? dec.actionPayload.taskId : ''}' })">
                Edit
              </button>
              <button class="btn btn-primary btn-sm" onclick="SentirxStore.actOnDecision('${dec.id}', 'approve')">
                <span class="material-symbols-outlined" style="font-size: 16px;">check</span>
                Approve Recommendation
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderHistoryList(items) {
    return `
      <div class="card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 16px 0;">Resolved Actions</h3>
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${items.map(dec => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
              <div>
                <div style="font-weight: 600; font-size: 13.5px; color: var(--text-main);">${dec.title}</div>
                <div style="font-size: 12px; color: var(--text-muted);">${dec.projectName} · ${dec.impact}</div>
              </div>
              <span class="badge ${dec.status === 'Approved' ? 'badge-success' : 'badge-neutral'}">
                ${dec.status}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};
