// View: Admin & AI Settings / Customization Center
// Sentirx OS - Phase 2 (80% Milestone)

window.SettingsView = {
  tab: 'weights', // 'weights', 'thresholds', 'roles', 'notifications', 'theme'

  render(state) {
    const settings = state.settings || {};
    const weights = settings.scoringWeights || { skillMatch: 40, availability: 20, performance: 20, overloadPenalty: 15, skillCurrency: 5 };
    const thresholds = settings.thresholds || { capacityCeiling: 80, burnoutAlert: 85, stalledTaskHours: 48, minSkillProficiency: 3.0, rebalanceSensitivity: 'Medium' };
    const notifications = settings.notifications || { inApp: true, email: true, emailRecipient: 'manager@sentirx.ai', digestFrequency: 'Daily', webhookUrl: 'https://hooks.slack.com/services/T00/B00/sentirx-alerts' };
    const theme = settings.theme || { accentColor: '#d9643a', displayDensity: 'Comfortable', telemetryVisible: true };
    const rolesConfig = settings.roles || { multiRoleAccess: true, autoApproveMinorReassignments: false, maxAutoApprovalHours: 4 };

    // Calculate sum of positive weights for normalization indicator
    const totalPos = (weights.skillMatch || 0) + (weights.availability || 0) + (weights.performance || 0) + (weights.skillCurrency || 0);

    return `
      <div class="content-canvas">
        <!-- Page Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">System Customization & Admin Center</h1>
              <span class="badge badge-info">Founder & Manager Controls</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Tune the autonomous allocation formula, zero-crunch capacity ceilings, notification channels, and workspace design.
            </p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="SettingsView.resetDefaults()">
              <span class="material-symbols-outlined" style="font-size: 16px;">restart_alt</span>
              Reset Defaults
            </button>
            <button class="btn btn-primary btn-sm" onclick="SettingsView.saveAll()">
              <span class="material-symbols-outlined" style="font-size: 16px;">save</span>
              Save Customizations
            </button>
          </div>
        </div>

        <!-- 5-Tab Customization Navigation -->
        <div style="display: flex; gap: 8px; border-bottom: 1px solid var(--border); padding-bottom: 8px; flex-wrap: wrap;">
          <button class="btn ${this.tab === 'weights' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="SettingsView.setTab('weights')">
            <span class="material-symbols-outlined" style="font-size: 16px;">tune</span>
            AI Scoring & Allocation Weights
          </button>
          <button class="btn ${this.tab === 'thresholds' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="SettingsView.setTab('thresholds')">
            <span class="material-symbols-outlined" style="font-size: 16px;">speed</span>
            Capacity & Safety Ceilings
          </button>
          <button class="btn ${this.tab === 'roles' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="SettingsView.setTab('roles')">
            <span class="material-symbols-outlined" style="font-size: 16px;">admin_panel_settings</span>
            Roles & Squad Permissions
          </button>
          <button class="btn ${this.tab === 'notifications' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="SettingsView.setTab('notifications')">
            <span class="material-symbols-outlined" style="font-size: 16px;">notifications_active</span>
            Alerts & Webhooks
          </button>
          <button class="btn ${this.tab === 'theme' ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="SettingsView.setTab('theme')">
            <span class="material-symbols-outlined" style="font-size: 16px;">palette</span>
            Appearance & Theme
          </button>
        </div>

        <!-- Tab Content -->
        ${this.tab === 'weights' ? this.renderWeights(weights, totalPos) : ''}
        ${this.tab === 'thresholds' ? this.renderThresholds(thresholds) : ''}
        ${this.tab === 'roles' ? this.renderRoles(state, rolesConfig) : ''}
        ${this.tab === 'notifications' ? this.renderNotifications(notifications) : ''}
        ${this.tab === 'theme' ? this.renderTheme(theme) : ''}
      </div>
    `;
  },

  setTab(t) {
    this.tab = t;
    SentirxStore.notify();
  },

  renderWeights(weights, totalPos) {
    const activePreset = SentirxStore.state.settings.activePreset || 'default';

    return `
      <div style="display: flex; flex-direction: column; gap: 20px;">
        <!-- Presets Selection Bar -->
        <div class="card" style="padding: 18px 24px;">
          <div style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 8px;">
            Optimization Formula Presets
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button class="btn ${activePreset === 'default' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SentirxStore.applyWeightsPreset('default')">
              Default Balanced (40/20/20/15/5)
            </button>
            <button class="btn ${activePreset === 'strictSkill' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SentirxStore.applyWeightsPreset('strictSkill')">
              Strict Skill Match (55/15/15/10/5)
            </button>
            <button class="btn ${activePreset === 'antiBurnout' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SentirxStore.applyWeightsPreset('antiBurnout')">
              Anti-Burnout Conservative (30/30/15/20/5)
            </button>
            <button class="btn ${activePreset === 'velocityRush' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SentirxStore.applyWeightsPreset('velocityRush')">
              Velocity Rush (30/15/35/15/5)
            </button>
          </div>
        </div>

        <!-- Sliders Card -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <div>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Multi-Objective Linear Scoring Function</h3>
              <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
                $$\\mathcal{O}(c, t) = w_1 \\cdot \\text{Skill} + w_2 \\cdot \\text{Avail} + w_3 \\cdot \\text{Perf} + w_5 \\cdot \\text{Recency} - w_4 \\cdot \\mathcal{P}_{\\text{overload}}$$
              </p>
            </div>
            <div style="text-align: right;">
              <span class="badge ${totalPos === 85 ? 'badge-success' : 'badge-info'}" style="font-size: 12px;">
                Positive Base: ${totalPos}%
              </span>
            </div>
          </div>

          <!-- Visual Bar Distribution -->
          <div style="height: 10px; width: 100%; border-radius: 6px; overflow: hidden; display: flex; margin-bottom: 24px; background: var(--border-subtle);">
            <div style="width: ${weights.skillMatch}%; background: #2563eb;" title="Skill Match: ${weights.skillMatch}%"></div>
            <div style="width: ${weights.availability}%; background: #10b981;" title="Availability: ${weights.availability}%"></div>
            <div style="width: ${weights.performance}%; background: #8b5cf6;" title="Performance: ${weights.performance}%"></div>
            <div style="width: ${weights.skillCurrency || 5}%; background: #06b6d4;" title="Skill Recency: ${weights.skillCurrency || 5}%"></div>
            <div style="width: ${weights.overloadPenalty}%; background: #ef4444;" title="Overload Penalty: -${weights.overloadPenalty}%"></div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 20px; max-width: 680px;">
            <!-- w1 -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 6px;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 10px; height: 10px; border-radius: 2px; background: #2563eb;"></span>
                  w1: Skill Match & Proficiency Weight
                </span>
                <span style="color: var(--primary); font-weight: 700;">${weights.skillMatch}%</span>
              </div>
              <input type="range" min="10" max="60" value="${weights.skillMatch}" style="width: 100%;" oninput="SettingsView.updateWeight('skillMatch', this.value)">
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Measures cosine match between required deliverable tags and engineer proficiencies.</div>
            </div>

            <!-- w2 -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 6px;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 10px; height: 10px; border-radius: 2px; background: #10b981;"></span>
                  w2: Available Bandwidth & Free Hours Weight
                </span>
                <span style="color: #10b981; font-weight: 700;">${weights.availability}%</span>
              </div>
              <input type="range" min="10" max="50" value="${weights.availability}" style="width: 100%;" oninput="SettingsView.updateWeight('availability', this.value)">
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Incentivizes assigning work to developers with greater unallocated capacity.</div>
            </div>

            <!-- w3 -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 6px;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 10px; height: 10px; border-radius: 2px; background: #8b5cf6;"></span>
                  w3: Sprint Velocity & Historical Delivery Weight
                </span>
                <span style="color: #8b5cf6; font-weight: 700;">${weights.performance}%</span>
              </div>
              <input type="range" min="5" max="40" value="${weights.performance}" style="width: 100%;" oninput="SettingsView.updateWeight('performance', this.value)">
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Weights historical on-time milestone fulfillment and peer recognition.</div>
            </div>

            <!-- w5 -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 6px;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 10px; height: 10px; border-radius: 2px; background: #06b6d4;"></span>
                  w5: Skill Currency & Hands-on Recency Weight
                </span>
                <span style="color: #06b6d4; font-weight: 700;">${weights.skillCurrency || 5}%</span>
              </div>
              <input type="range" min="0" max="20" value="${weights.skillCurrency || 5}" style="width: 100%;" oninput="SettingsView.updateWeight('skillCurrency', this.value)">
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Rewards developers who have actively shipped production commits in this skill in the past 90 days.</div>
            </div>

            <!-- w4 (penalty) -->
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; margin-bottom: 6px;">
                <span style="display: flex; align-items: center; gap: 6px;">
                  <span style="display: inline-block; width: 10px; height: 10px; border-radius: 2px; background: #ef4444;"></span>
                  w4: Overload & Burnout Diversion Penalty
                </span>
                <span style="color: var(--danger); font-weight: 700;">-${weights.overloadPenalty}%</span>
              </div>
              <input type="range" min="5" max="30" value="${weights.overloadPenalty}" style="width: 100%;" oninput="SettingsView.updateWeight('overloadPenalty', this.value)">
              <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Exponential penalty applied when engineer commitment crosses 75% load.</div>
            </div>

            <!-- Actions Bar -->
            <div style="margin-top: 10px; display: flex; gap: 10px; align-items: center;">
              <button class="btn btn-primary btn-sm" onclick="SentirxStore.recalculateAllocation()">
                <span class="material-symbols-outlined" style="font-size: 16px;">calculate</span>
                Test & Recalculate CP-SAT Algorithm
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderThresholds(thresholds) {
    return `
      <div class="card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Squad Capacity & Workload Safety Ceilings</h3>
        <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 24px 0;">
          Strict objective bounds enforced by the Stage 1 Disqualification Filter and real-time monitoring cron.
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
          <!-- Ceiling -->
          <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 4px;">Zero-Crunch Capacity Ceiling</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
              Hard ceiling where automated recommendations will never schedule additional deliverables.
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: 700; color: var(--primary); margin-bottom: 6px;">
              <span>Max Capacity Limit</span>
              <span>${thresholds.capacityCeiling}%</span>
            </div>
            <input type="range" min="60" max="100" value="${thresholds.capacityCeiling}" style="width: 100%;" oninput="SettingsView.updateThreshold('capacityCeiling', this.value)">
          </div>

          <!-- Burnout Alert -->
          <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 4px;">Burnout Alert Threshold</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
              Triggers visual alert badges and stages preventive rebalancing in Decision Inbox.
            </div>
            <div style="display: flex; justify-content: space-between; font-weight: 700; color: var(--danger); margin-bottom: 6px;">
              <span>Alert Threshold</span>
              <span>${thresholds.burnoutAlert}%</span>
            </div>
            <input type="range" min="70" max="95" value="${thresholds.burnoutAlert}" style="width: 100%;" oninput="SettingsView.updateThreshold('burnoutAlert', this.value)">
          </div>

          <!-- Stalled Hours -->
          <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 4px;">Stagnant Task Inactivity Alert</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
              Flags deliverables with no git activity or status update for manager review.
            </div>
            <select class="form-select" onchange="SettingsView.updateThreshold('stalledTaskHours', this.value)">
              <option value="24" ${thresholds.stalledTaskHours == 24 ? 'selected' : ''}>24 Hours (Fast Pace)</option>
              <option value="48" ${thresholds.stalledTaskHours == 48 ? 'selected' : ''}>48 Hours (Standard Default)</option>
              <option value="72" ${thresholds.stalledTaskHours == 72 ? 'selected' : ''}>72 Hours (Relaxed)</option>
            </select>
          </div>

          <!-- Skill Floor -->
          <div style="padding: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 4px;">Minimum Skill Proficiency Floor</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
              Candidates below this score are disqualified in Stage 1 Hard Filter.
            </div>
            <select class="form-select" onchange="SettingsView.updateThreshold('minSkillProficiency', this.value)">
              <option value="2.0" ${thresholds.minSkillProficiency == 2.0 ? 'selected' : ''}>2.0 / 5.0 (Basic Knowledge)</option>
              <option value="3.0" ${thresholds.minSkillProficiency == 3.0 ? 'selected' : ''}>3.0 / 5.0 (Production Proficient - Recommended)</option>
              <option value="4.0" ${thresholds.minSkillProficiency == 4.0 ? 'selected' : ''}>4.0 / 5.0 (Senior Specialist Floor)</option>
            </select>
          </div>
        </div>
      </div>
    `;
  },

  renderRoles(state, rolesConfig) {
    return `
      <div class="card" style="padding: 24px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
          <div>
            <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Team Member Roles & Granular Permissions</h3>
            <p style="font-size: 13px; color: var(--text-muted); margin: 0;">
              Sentirx OS supports users holding multiple simultaneous operational hats (e.g. Manager + Tech Lead + Senior Engineer).
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('addEmployeeModal', { defaultAccountRole: 'Manager' })">
              <span class="material-symbols-outlined" style="font-size: 16px;">supervisor_account</span>
              + Add Manager
            </button>
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('addEmployeeModal', { defaultAccountRole: 'Employee' })">
              <span class="material-symbols-outlined" style="font-size: 16px;">person_add</span>
              + Add Employee
            </button>
            <label style="font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer;">
              <input type="checkbox" ${rolesConfig.multiRoleAccess ? 'checked' : ''} onchange="SettingsView.updateRoleConfig('multiRoleAccess', this.checked)">
              Multi-Role Switching
            </label>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${state.employees.map(e => {
            const acctRole = e.accountRole || 'Employee';
            return `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); flex-wrap: wrap; gap: 10px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div class="brand-icon" style="width: 36px; height: 36px; background: var(--primary-light); color: var(--primary); font-size: 13px; font-weight: 700;">${e.initials || 'EM'}</div>
                <div>
                  <div style="font-weight: 600; font-size: 14px;">${e.name}</div>
                  <div style="font-size: 12px; color: var(--text-muted);">${e.role} · ${e.department || 'Squad Core'}</div>
                </div>
              </div>
              <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                <select class="form-select" style="width: auto; font-size: 12px; padding: 4px 10px;" onchange="SentirxStore.updateEmployeeRole('${e.id}', this.value)">
                  <option value="Employee" ${acctRole === 'Employee' ? 'selected' : ''}>💻 Employee</option>
                  <option value="Manager" ${acctRole === 'Manager' ? 'selected' : ''}>👔 Manager</option>
                  <option value="Admin" ${acctRole === 'Admin' ? 'selected' : ''}>👑 Admin</option>
                </select>
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('editEmployeeModal', { employeeId: '${e.id}' })">
                  Manage Resource
                </button>
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${e.id}' })">
                  Assign
                </button>
                <button class="btn btn-ghost btn-sm" style="color: var(--danger); padding: 4px 6px;" onclick="SentirxStore.openModal('deleteEmployeeModal', { employeeId: '${e.id}' })" title="Remove Member">
                  <span class="material-symbols-outlined" style="font-size: 16px;">delete</span>
                </button>
              </div>
            </div>
          `;
          }).join('')}
        </div>
      </div>
    `;
  },

  renderNotifications(notifications) {
    return `
      <div class="card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Alert Notification Channels & Webhook Integration</h3>
        <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 20px 0;">
          Configure where milestone bottleneck warnings, leave conflict alerts, and Decision Inbox requests are dispatched.
        </p>

        <div style="display: flex; flex-direction: column; gap: 20px; max-width: 680px;">
          <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <label style="display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 13.5px; cursor: pointer;">
              <input type="checkbox" ${notifications.inApp ? 'checked' : ''} onchange="SettingsView.updateNotification('inApp', this.checked)">
              In-App Notification Center & Real-time Toast Alerts
            </label>
            <p style="font-size: 12px; color: var(--text-muted); margin: 4px 0 0 26px;">
              Pushes immediate notifications to the bell menu when decisions are staged.
            </p>
          </div>

          <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <label style="display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 13.5px; cursor: pointer;">
              <input type="checkbox" ${notifications.email ? 'checked' : ''} onchange="SettingsView.updateNotification('email', this.checked)">
              Work Email Notification Digest
            </label>
            <div style="margin: 10px 0 0 26px; display: flex; flex-direction: column; gap: 8px;">
              <input type="email" class="form-input" style="max-width: 380px;" value="${notifications.emailRecipient || 'manager@sentirx.ai'}" onchange="SettingsView.updateNotification('emailRecipient', this.value)" placeholder="Work email address">
              <select class="form-select" style="max-width: 240px;" onchange="SettingsView.updateNotification('digestFrequency', this.value)">
                <option value="Daily" ${notifications.digestFrequency === 'Daily' ? 'selected' : ''}>Daily 09:00 AM Digest</option>
                <option value="Realtime" ${notifications.digestFrequency === 'Realtime' ? 'selected' : ''}>Realtime on Urgent Severity</option>
              </select>
            </div>
          </div>

          <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 4px;">Slack / Discord / Microsoft Teams Webhook URL</div>
            <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 10px 0;">
              Broadcast sprint health status and automated reassignment proposals directly to your engineering channel.
            </p>
            <div style="display: flex; gap: 8px;">
              <input type="url" id="webhookInput" class="form-input" value="${notifications.webhookUrl || ''}" placeholder="https://hooks.slack.com/services/..." onchange="SettingsView.updateNotification('webhookUrl', this.value)">
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.testSlackWebhook(document.getElementById('webhookInput').value)">
                Send Test Ping
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  renderTheme(theme) {
    const colors = [
      { name: "Claude Terracotta (Default Warm)", hex: "#d9643a" },
      { name: "Warm Sunset Orange", hex: "#ea580c" },
      { name: "Electric Indigo", hex: "#4f46e5" },
      { name: "Emerald Squad", hex: "#059669" },
      { name: "Sentirx Blue", hex: "#2563eb" }
    ];

    return `
      <div class="card" style="padding: 24px;">
        <h3 style="font-size: 16px; font-weight: 700; margin: 0 0 4px 0;">Workspace Appearance & Customization</h3>
        <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 24px 0;">
          Tailor colors, UI density, and telemetry badges for your squad workflow.
        </p>

        <div style="display: flex; flex-direction: column; gap: 24px; max-width: 600px;">
          <!-- Theme Mode Switcher -->
          <div>
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 10px;">Color Scheme Mode</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
              <div style="padding: 14px; border-radius: 12px; border: 2px solid ${SentirxStore.state.themeMode !== 'dark' ? 'var(--primary)' : 'var(--border)'}; background: var(--surface-card); cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.2s ease;"
                   onclick="SentirxStore.setThemeMode('light')">
                <span class="material-symbols-outlined" style="font-size: 24px; color: #f59e0b;">light_mode</span>
                <div>
                  <div style="font-weight: 700; font-size: 13px; color: var(--text-main);">Executive Light</div>
                  <div style="font-size: 11px; color: var(--text-muted);">Crisp porcelain & frosted glass</div>
                </div>
              </div>
              <div style="padding: 14px; border-radius: 12px; border: 2px solid ${SentirxStore.state.themeMode === 'dark' ? 'var(--primary)' : 'var(--border)'}; background: var(--surface-card); cursor: pointer; display: flex; align-items: center; gap: 12px; transition: all 0.2s ease;"
                   onclick="SentirxStore.setThemeMode('dark')">
                <span class="material-symbols-outlined" style="font-size: 24px; color: #38bdf8;">dark_mode</span>
                <div>
                  <div style="font-weight: 700; font-size: 13px; color: var(--text-main);">Cyber Midnight Dark</div>
                  <div style="font-size: 11px; color: var(--text-muted);">High contrast OLED dark mode</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 10px;">Primary Brand Accent Color</div>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              ${colors.map(c => `
                <button type="button" style="display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 8px; border: 2px solid ${theme.accentColor === c.hex ? c.hex : 'var(--border)'}; background: var(--surface); cursor: pointer;"
                        onclick="SettingsView.setAccent('${c.hex}')">
                  <span style="width: 14px; height: 14px; border-radius: 50%; background: ${c.hex}; display: inline-block;"></span>
                  <span style="font-size: 12.5px; font-weight: 600;">${c.name}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <div style="font-weight: 600; font-size: 13.5px; margin-bottom: 10px;">Display Layout Density</div>
            <div style="display: flex; gap: 12px;">
              <button class="btn ${theme.displayDensity === 'Comfortable' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SettingsView.setDensity('Comfortable')">
                Comfortable (Spacious)
              </button>
              <button class="btn ${theme.displayDensity === 'Compact' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="SettingsView.setDensity('Compact')">
                Compact (High Information Density)
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  updateWeight(key, val) {
    if (!SentirxStore.state.settings.scoringWeights) {
      SentirxStore.state.settings.scoringWeights = {};
    }
    SentirxStore.state.settings.scoringWeights[key] = parseInt(val, 10);
    SentirxStore.notify();
  },

  updateThreshold(key, val) {
    if (!SentirxStore.state.settings.thresholds) {
      SentirxStore.state.settings.thresholds = {};
    }
    SentirxStore.state.settings.thresholds[key] = isNaN(val) ? val : Number(val);
    SentirxStore.notify();
  },

  updateRoleConfig(key, val) {
    if (!SentirxStore.state.settings.roles) {
      SentirxStore.state.settings.roles = {};
    }
    SentirxStore.state.settings.roles[key] = val;
    SentirxStore.notify();
  },

  updateNotification(key, val) {
    if (!SentirxStore.state.settings.notifications) {
      SentirxStore.state.settings.notifications = {};
    }
    SentirxStore.state.settings.notifications[key] = val;
    SentirxStore.notify();
  },

  setAccent(color) {
    SentirxStore.setThemeAccent(color);
  },

  setDensity(density) {
    if (!SentirxStore.state.settings.theme) SentirxStore.state.settings.theme = {};
    SentirxStore.state.settings.theme.displayDensity = density;
    SentirxStore.showToast(`Display density set to ${density}`);
    SentirxStore.notify();
  },

  resetDefaults() {
    SentirxStore.applyWeightsPreset('default');
    SentirxStore.showToast('Restored settings to factory recommended defaults');
  },

  async saveAll() {
    await SentirxStore.updateCustomSettings(SentirxStore.state.settings);
  }
};
