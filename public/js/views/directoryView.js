// View: Employee Directory & Gamified Recognition Leaderboard

window.DirectoryView = {
  activeTab: 'leaderboard', // 'leaderboard' or 'directory'
  filterRole: 'All',

  setRoleFilter(role) {
    this.filterRole = role;
    SentirxStore.notify();
  },

  render(state) {
    const { employees } = state;
    const sortedByPoints = [...employees].sort((a,b) => (b.monthlyPoints || 0) - (a.monthlyPoints || 0));

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Team Hub & Recognition</h1>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Employee performance, skill currency, team leaderboard, and peer-to-manager recognition stars.
            </p>
          </div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('addEmployeeModal')">
              <span class="material-symbols-outlined" style="font-size: 18px;">person_add</span>
              + Add Team Member
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('awardStarModal')">
              <span class="material-symbols-outlined" style="color: var(--gold); font-size: 18px;">grade</span>
              Award Stars
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('smartAssignModal')">
              <span class="material-symbols-outlined" style="font-size: 18px;">assignment_ind</span>
              Smart Assign
            </button>
          </div>
        </div>

        <!-- Tab Switcher -->
        <div style="display: flex; gap: 8px; border-bottom: 1px solid var(--border); padding-bottom: 8px;">
          <button class="btn ${this.activeTab === 'leaderboard' ? 'btn-primary' : 'btn-ghost'} btn-sm" 
                  onclick="DirectoryView.setTab('leaderboard')">
            <span class="material-symbols-outlined" style="font-size: 18px;">military_tech</span>
            Monthly Leaderboard & Stars
          </button>
          <button class="btn ${this.activeTab === 'directory' ? 'btn-primary' : 'btn-ghost'} btn-sm" 
                  onclick="DirectoryView.setTab('directory')">
            <span class="material-symbols-outlined" style="font-size: 18px;">contacts</span>
            Employee Roster Directory (${employees.length})
          </button>
        </div>

        ${this.activeTab === 'leaderboard' ? this.renderLeaderboard(sortedByPoints) : this.renderDirectoryTable(employees)}
      </div>
    `;
  },

  setTab(tab) {
    this.activeTab = tab;
    SentirxStore.notify();
  },

  renderLeaderboard(sortedEmployees) {
    const top1 = sortedEmployees[0];
    const top2 = sortedEmployees[1];
    const top3 = sortedEmployees[2];

    return `
      <!-- Top 3 Podium Cards -->
      <div class="leaderboard-podium">
        <!-- Rank 2 -->
        ${top2 ? `
          <div class="podium-card rank-2">
            <div class="podium-rank">2</div>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80" 
                 class="user-avatar" style="width: 56px; height: 56px; margin-bottom: 8px;" alt="${top2.name}">
            <h3 style="font-size: 16px; font-weight: 700; margin: 0;">${top2.name}</h3>
            <span style="font-size: 12px; color: var(--text-muted);">${top2.role}</span>
            <div style="display: flex; gap: 6px; margin: 8px 0; justify-content: center; flex-wrap: wrap;">
              <span class="star-badge">★ ${top2.stars} Stars</span>
              <span class="badge badge-neutral">${top2.monthlyPoints} pts</span>
            </div>
            <div style="display: flex; gap: 4px; justify-content: center; flex-wrap: wrap;">
              ${(top2.badges || []).map(b => `<span class="badge-tag">${b}</span>`).join('')}
            </div>
            <button class="btn btn-ghost btn-sm" style="margin-top: 12px;" onclick="SentirxStore.openModal('awardStarModal', { employeeId: '${top2.id}' })">
              Give Star ★
            </button>
          </div>
        ` : ''}

        <!-- Rank 1 (Sprint MVP) -->
        ${top1 ? `
          <div class="podium-card rank-1">
            <span class="material-symbols-outlined podium-crown">crown</span>
            <div class="podium-rank">1</div>
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80" 
                 class="user-avatar" style="width: 64px; height: 64px; margin-bottom: 8px; border: 2px solid var(--gold);" alt="${top1.name}">
            <h3 style="font-size: 17px; font-weight: 800; margin: 0; color: #b45309;">${top1.name}</h3>
            <span style="font-size: 12px; color: var(--text-muted); font-weight: 600;">Sprint MVP & Frontend Architect</span>
            <div style="display: flex; gap: 6px; margin: 8px 0; justify-content: center; flex-wrap: wrap;">
              <span class="star-badge" style="background: var(--gold-bg); border-color: var(--gold);">★ ${top1.stars} Stars</span>
              <span class="badge badge-info" style="font-weight: 700;">${top1.monthlyPoints} pts</span>
            </div>
            <div style="display: flex; gap: 4px; justify-content: center; flex-wrap: wrap;">
              ${(top1.badges || []).map(b => `<span class="badge-tag" style="background: #fef3c7; border-color: #fde68a;">${b}</span>`).join('')}
            </div>
            <button class="btn btn-primary btn-sm" style="margin-top: 12px; background: var(--gold); border-color: var(--gold); color: #fff;" onclick="SentirxStore.openModal('awardStarModal', { employeeId: '${top1.id}' })">
              Recognize MVP ★
            </button>
          </div>
        ` : ''}

        <!-- Rank 3 -->
        ${top3 ? `
          <div class="podium-card rank-3">
            <div class="podium-rank">3</div>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80" 
                 class="user-avatar" style="width: 56px; height: 56px; margin-bottom: 8px;" alt="${top3.name}">
            <h3 style="font-size: 16px; font-weight: 700; margin: 0;">${top3.name}</h3>
            <span style="font-size: 12px; color: var(--text-muted);">${top3.role}</span>
            <div style="display: flex; gap: 6px; margin: 8px 0; justify-content: center; flex-wrap: wrap;">
              <span class="star-badge">★ ${top3.stars} Stars</span>
              <span class="badge badge-neutral">${top3.monthlyPoints} pts</span>
            </div>
            <div style="display: flex; gap: 4px; justify-content: center; flex-wrap: wrap;">
              ${(top3.badges || []).map(b => `<span class="badge-tag">${b}</span>`).join('')}
            </div>
            <button class="btn btn-ghost btn-sm" style="margin-top: 12px;" onclick="SentirxStore.openModal('awardStarModal', { employeeId: '${top3.id}' })">
              Give Star ★
            </button>
          </div>
        ` : ''}
      </div>

      <!-- Complete Leaderboard Standings -->
      <div class="card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 16px 0;">All Team Standings (Month of October)</h3>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
            <thead>
              <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600;">
                <th style="padding: 10px 12px;">RANK</th>
                <th style="padding: 10px 12px;">ENGINEER</th>
                <th style="padding: 10px 12px;">STARS EARNED</th>
                <th style="padding: 10px 12px;">ACTIVE BADGES</th>
                <th style="padding: 10px 12px;">SPRINT VELOCITY</th>
                <th style="padding: 10px 12px;">MONTHLY POINTS</th>
                <th style="padding: 10px 12px; text-align: right;">RECOGNIZE</th>
              </tr>
            </thead>
            <tbody>
              ${sortedEmployees.map((e, index) => `
                <tr style="border-bottom: 1px solid var(--border-subtle);">
                  <td style="padding: 12px;">
                    <span class="podium-rank" style="margin: 0; width: 26px; height: 26px; font-size: 12px;">
                      #${index + 1}
                    </span>
                  </td>
                  <td style="padding: 12px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                      <div class="brand-icon" style="width: 30px; height: 30px; font-size: 11px; background: var(--primary-light); color: var(--primary);">
                        ${e.initials}
                      </div>
                      <div>
                        <div style="font-weight: 600; color: var(--text-main);">${e.name}</div>
                        <div style="font-size: 11.5px; color: var(--text-muted);">${e.role}</div>
                      </div>
                    </div>
                  </td>
                  <td style="padding: 12px;">
                    <span class="star-badge">★ ${e.stars}</span>
                  </td>
                  <td style="padding: 12px;">
                    <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                      ${(e.badges || []).map(b => `<span class="badge-tag">${b}</span>`).join('')}
                    </div>
                  </td>
                  <td style="padding: 12px;">
                    <div style="display: flex; align-items: center; gap: 6px;">
                      <span class="badge badge-success">98% On-Time</span>
                    </div>
                  </td>
                  <td style="padding: 12px; font-weight: 700; color: var(--primary);">
                    ${e.monthlyPoints} pts
                  </td>
                  <td style="padding: 12px; text-align: right;">
                    <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('awardStarModal', { employeeId: '${e.id}' })">
                      ★ Award
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderDirectoryTable(employees) {
    const roles = ['All', 'Frontend', 'Backend', 'Data', 'Design'];
    const filtered = this.filterRole === 'All' 
      ? employees 
      : employees.filter(e => 
          (e.role || '').toLowerCase().includes(this.filterRole.toLowerCase()) || 
          (e.department || '').toLowerCase().includes(this.filterRole.toLowerCase())
        );

    return `
      <div class="card" style="padding: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${roles.map(r => `
              <button class="btn ${this.filterRole === r ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="DirectoryView.setRoleFilter('${r}')">
                ${r === 'All' ? 'All Roles' : r}
              </button>
            `).join('')}
          </div>
          <span style="font-size: 12.5px; color: var(--text-muted);">Showing ${filtered.length} of ${employees.length} team members</span>
        </div>

        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
            <thead>
              <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600;">
                <th style="padding: 10px 12px;">NAME</th>
                <th style="padding: 10px 12px;">ROLE & DEPT</th>
                <th style="padding: 10px 12px;">TOP SKILLS</th>
                <th style="padding: 10px 12px;">CAPACITY</th>
                <th style="padding: 10px 12px;">PERFORMANCE</th>
                <th style="padding: 10px 12px;">STATUS</th>
                <th style="padding: 10px 12px; text-align: right;">ACTION</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(e => `
                <tr style="border-bottom: 1px solid var(--border-subtle); cursor: pointer;" onclick="window.location.hash='#profile?id=${e.id}'">
                  <td style="padding: 12px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                      <div class="brand-icon" style="width: 32px; height: 32px; font-size: 11px; background: var(--primary-light); color: var(--primary);">
                        ${e.initials}
                      </div>
                      <div>
                        <div style="font-weight: 600; color: var(--text-main);">${e.name}</div>
                        <div style="font-size: 11px; color: var(--text-muted);">Joined ${e.joiningDate}</div>
                      </div>
                    </div>
                  </td>
                  <td style="padding: 12px;">
                    <div style="color: var(--text-main); font-weight: 500;">${e.role}</div>
                    <div style="font-size: 11.5px; color: var(--text-muted);">${e.department}</div>
                  </td>
                  <td style="padding: 12px;">
                    <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                      ${(e.skills || []).slice(0, 3).map(s => `
                        <span class="badge badge-neutral" style="font-size: 11px;">${s.name || s} ${s.score ? '(' + s.score + '%)' : ''}</span>
                      `).join('')}
                    </div>
                  </td>
                  <td style="padding: 12px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                      <div class="progress-track" style="width: 70px;">
                        <div class="progress-fill ${e.loadPercentage > 85 ? 'danger' : e.loadPercentage > 60 ? 'warning' : 'success'}" style="width: ${e.loadPercentage}%;"></div>
                      </div>
                      <span style="font-weight: 600; font-size: 12px;">${e.loadPercentage}%</span>
                    </div>
                  </td>
                  <td style="padding: 12px;">
                    <span style="font-weight: 600; color: var(--text-main);">★ ${e.performanceScore} / 5.0</span>
                  </td>
                  <td style="padding: 12px;">
                    ${e.leaveStatus && e.leaveStatus.isOnLeave 
                      ? `<span class="badge badge-danger">Medical Leave</span>` 
                      : e.loadPercentage > 85 
                      ? `<span class="badge badge-warning">Near Max</span>` 
                      : `<span class="badge badge-success">Available</span>`}
                  </td>
                  <td style="padding: 12px; text-align: right;" onclick="event.stopPropagation()">
                    <div style="display: flex; gap: 6px; justify-content: flex-end; align-items: center;">
                      <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${e.id}' })" title="Smart Assign Tasks">
                        <span class="material-symbols-outlined" style="font-size: 15px;">assignment_ind</span>
                        Assign
                      </button>
                      <button class="btn btn-ghost btn-sm" style="color: var(--danger); padding: 5px 8px;" onclick="SentirxStore.openModal('deleteEmployeeModal', { employeeId: '${e.id}' })" title="Remove Member from Squad">
                        <span class="material-symbols-outlined" style="font-size: 17px;">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};

