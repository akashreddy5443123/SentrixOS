// View: Project Task Board & Kanban (Full Cross-Project Backlog)
// Sentirx OS - Intelligent Resource Allocation & Agile Delivery

var BoardView = window.BoardView = {
  filterAssignee: 'All',
  filterProject: 'All',
  filterPriority: 'All',
  searchQuery: '',

  render(state) {
    const { tasks = [], employees = [], projects = [] } = state;
    const columns = [
      { id: "To Do", label: "To Do", icon: "pending_actions", color: "#3b82f6", bg: "rgba(59, 130, 246, 0.08)", border: "rgba(59, 130, 246, 0.25)" },
      { id: "In Progress", label: "In Progress", icon: "bolt", color: "#6366f1", bg: "rgba(99, 102, 241, 0.08)", border: "rgba(99, 102, 241, 0.25)" },
      { id: "Needs Attention", label: "Needs Attention", icon: "warning", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.08)", border: "rgba(245, 158, 11, 0.25)" },
      { id: "Done", label: "Done", icon: "check_circle", color: "#10b981", bg: "rgba(16, 185, 129, 0.08)", border: "rgba(16, 185, 129, 0.25)" }
    ];

    // Compute sprint metrics
    const totalTasks = tasks.length;
    const doneTasks = tasks.filter(t => t.status === 'Done').length;
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
    const blockedTasks = tasks.filter(t => t.status === 'Blocked' || t.status === 'Needs Attention').length;
    const totalEstHours = tasks.reduce((sum, t) => sum + (Number(t.estimatedHours) || 0), 0);
    const totalLoggedHours = tasks.reduce((sum, t) => sum + (Number(t.loggedHours) || 0), 0);
    const sprintProgressPct = totalEstHours > 0 ? Math.round((totalLoggedHours / totalEstHours) * 100) : 0;

    let filteredTasks = tasks;
    if (this.filterAssignee !== 'All') {
      filteredTasks = filteredTasks.filter(t => (t.assigneeName || '').includes(this.filterAssignee));
    }
    if (this.filterProject !== 'All') {
      filteredTasks = filteredTasks.filter(t => (t.projectName === this.filterProject || t.projectId === this.filterProject));
    }
    if (this.filterPriority !== 'All') {
      filteredTasks = filteredTasks.filter(t => t.priority === this.filterPriority);
    }
    if (this.searchQuery && this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      filteredTasks = filteredTasks.filter(t => 
        (t.title || '').toLowerCase().includes(q) ||
        (t.description || '').toLowerCase().includes(q) ||
        (t.id || '').toLowerCase().includes(q) ||
        (t.requiredSkill || '').toLowerCase().includes(q)
      );
    }

    return `
      <div class="content-canvas" style="display: flex; flex-direction: column; gap: 20px;">
        
        <!-- Header & Quick Action Hub -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <h1 style="font-size: 24px; font-weight: 800; color: var(--navy, #0f2a6b); margin: 0; letter-spacing: -0.02em;">
                Cross-Project Sprint Task Board
              </h1>
              <span class="badge badge-ai" style="padding: 4px 10px; font-size: 11px; font-weight: 700; background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; border-radius: 9999px;">
                ⚡ Live Squad Orchestration Mesh
              </span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted, #64748b); margin: 5px 0 0 0; max-width: 780px;">
              Autonomous task distribution across active client portfolios. Intelligent cross-project resource balancing with 1-click execution transitions.
            </p>
          </div>
          
          <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap;">
            <button class="btn btn-secondary btn-sm" style="display: flex; align-items: center; gap: 6px; font-weight: 700; background: #ffffff; border: 1px solid #cbd5e1; box-shadow: 0 1px 2px rgba(15,23,42,0.05);" onclick="window.location.hash='#planner'">
              <span class="material-symbols-outlined" style="font-size: 17px; color: #4f46e5;">psychology</span>
              <span>Customer AI Planner</span>
              <span style="font-size: 9px; padding: 1px 5px; background: #e0e7ff; color: #4338ca; border-radius: 4px; font-weight: 800;">NEW</span>
            </button>
            <button class="btn btn-secondary btn-sm" style="display: flex; align-items: center; gap: 6px; font-weight: 600;" onclick="SentirxStore.openModal('smartAssignModal')">
              <span class="material-symbols-outlined" style="font-size: 17px; color: #2563eb;">person_add</span>
              <span>Smart Assign</span>
            </button>
            <button class="btn btn-primary btn-sm" style="display: flex; align-items: center; gap: 6px; font-weight: 700; background: #2563eb; color: #ffffff; box-shadow: 0 4px 12px -2px rgba(37,99,235,0.35);" onclick="SentirxStore.openModal('newTaskModal')">
              <span class="material-symbols-outlined" style="font-size: 17px;">add</span>
              <span>Add Deliverable</span>
            </button>
          </div>
        </div>

        <!-- Sprint Performance Metric Cards -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
          <!-- Active Velocity -->
          <div class="card" style="padding: 16px; border-radius: 14px; border: 1px solid var(--border, #e2e8f0); background: var(--surface-card, #ffffff); box-shadow: 0 2px 8px -2px rgba(15,23,42,0.04);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase; letter-spacing: 0.04em;">Active Sprint Progress</span>
              <span class="material-symbols-outlined" style="color: #2563eb; font-size: 20px;">speed</span>
            </div>
            <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px;">
              <span style="font-size: 24px; font-weight: 800; color: var(--navy, #0f2a6b); font-family: 'JetBrains Mono', monospace;">${sprintProgressPct}%</span>
              <span style="font-size: 12px; color: #16a34a; font-weight: 700;">${doneTasks}/${totalTasks} Deliverables</span>
            </div>
            <div style="margin-top: 8px; height: 5px; background: #f1f5f9; border-radius: 9999px; overflow: hidden;">
              <div style="height: 100%; width: ${sprintProgressPct}%; background: linear-gradient(90deg, #2563eb, #10b981); border-radius: 9999px;"></div>
            </div>
          </div>

          <!-- Cross-Project Logged Hours -->
          <div class="card" style="padding: 16px; border-radius: 14px; border: 1px solid var(--border, #e2e8f0); background: var(--surface-card, #ffffff); box-shadow: 0 2px 8px -2px rgba(15,23,42,0.04);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase; letter-spacing: 0.04em;">Logged vs Estimated</span>
              <span class="material-symbols-outlined" style="color: #6366f1; font-size: 20px;">hourglass_bottom</span>
            </div>
            <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px;">
              <span style="font-size: 24px; font-weight: 800; color: var(--navy, #0f2a6b); font-family: 'JetBrains Mono', monospace;">${totalLoggedHours}h <span style="font-size: 14px; font-weight: 500; color: #94a3b8;">/ ${totalEstHours}h</span></span>
            </div>
            <div style="font-size: 11px; color: #64748b; margin-top: 6px; font-weight: 500;">
              Total cross-project capacity tracked across ${employees.length} engineers
            </div>
          </div>

          <!-- In-Flight Mesh Health -->
          <div class="card" style="padding: 16px; border-radius: 14px; border: 1px solid var(--border, #e2e8f0); background: var(--surface-card, #ffffff); box-shadow: 0 2px 8px -2px rgba(15,23,42,0.04);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase; letter-spacing: 0.04em;">Squad Harmony Index</span>
              <span class="material-symbols-outlined" style="color: ${blockedTasks > 0 ? '#f59e0b' : '#10b981'}; font-size: 20px;">verified</span>
            </div>
            ${(() => {
              const harmony = totalTasks > 0 ? Math.max(50, Math.round(((totalTasks - blockedTasks) / totalTasks) * 100)) : 100;
              return `
                <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px;">
                  <span style="font-size: 24px; font-weight: 800; color: ${blockedTasks > 0 ? '#d97706' : '#10b981'}; font-family: 'JetBrains Mono', monospace;">${harmony}%</span>
                  <span style="font-size: 11px; font-weight: 700; color: ${blockedTasks > 0 ? '#92400e' : '#047857'}; background: ${blockedTasks > 0 ? '#fef3c7' : '#d1fae5'}; padding: 2px 6px; border-radius: 4px;">
                    ${blockedTasks > 0 ? `${blockedTasks} Conflict(s)` : 'Zero Conflict'}
                  </span>
                </div>
              `;
            })()}
            <div style="font-size: 11px; color: #64748b; margin-top: 6px; font-weight: 500;">
              Holiday &amp; medical leave buffers dynamically active
            </div>
          </div>

          <!-- Active Attention Tracker -->
          <div class="card" style="padding: 16px; border-radius: 14px; border: 1px solid var(--border, #e2e8f0); background: var(--surface-card, #ffffff); box-shadow: 0 2px 8px -2px rgba(15,23,42,0.04);">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase; letter-spacing: 0.04em;">Blocked / Attention</span>
              <span class="material-symbols-outlined" style="color: ${blockedTasks > 0 ? '#ef4444' : '#10b981'}; font-size: 20px;">
                ${blockedTasks > 0 ? 'warning' : 'task_alt'}
              </span>
            </div>
            <div style="display: flex; align-items: baseline; gap: 8px; margin-top: 6px;">
              <span style="font-size: 24px; font-weight: 800; color: ${blockedTasks > 0 ? '#ef4444' : '#10b981'}; font-family: 'JetBrains Mono', monospace;">${blockedTasks}</span>
              <span style="font-size: 12px; color: #64748b;">${blockedTasks === 0 ? 'Clean flow' : 'Requires Manager Review'}</span>
            </div>
            <div style="font-size: 11px; color: #64748b; margin-top: 6px; font-weight: 500;">
              ${blockedTasks > 0 ? 'Click card to trigger 1-click re-balancer' : 'Sprint velocity on target'}
            </div>
          </div>
        </div>

        <!-- Filter & Search Toolbar -->
        <div class="card" style="padding: 14px 18px; border-radius: 14px; border: 1px solid var(--border, #e2e8f0); background: var(--surface-card, #ffffff); display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;">
          
          <div style="display: flex; gap: 14px; align-items: center; flex-wrap: wrap; flex: 1;">
            <!-- Real-time Text Filter -->
            <div style="position: relative; min-width: 220px; flex: 1; max-width: 320px;">
              <span class="material-symbols-outlined" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-size: 18px; color: #94a3b8;">search</span>
              <input type="text" placeholder="Search tasks, IDs, skills..." value="${this.searchQuery || ''}" 
                     oninput="BoardView.searchTasks(this.value)"
                     style="width: 100%; padding: 7px 12px 7px 34px; font-size: 12.5px; border-radius: 10px; border: 1px solid var(--border, #e2e8f0); background: var(--surface, #f8faff); outline: none;" />
            </div>

            <!-- Project Selector Dropdown -->
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase;">Project:</span>
              <select class="form-select" style="padding: 6px 12px; font-size: 12px; border-radius: 9px; width: auto; font-weight: 600;" onchange="BoardView.filterProjectBy(this.value)">
                <option value="All" ${this.filterProject === 'All' ? 'selected' : ''}>All Active Projects (${projects.length})</option>
                ${projects.map(p => `
                  <option value="${p.name}" ${this.filterProject === p.name ? 'selected' : ''}>${p.name}</option>
                `).join('')}
              </select>
            </div>

            <!-- Priority Selector -->
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="font-size: 11px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase;">Priority:</span>
              <select class="form-select" style="padding: 6px 10px; font-size: 12px; border-radius: 9px; width: auto; font-weight: 600;" onchange="BoardView.filterPriorityBy(this.value)">
                <option value="All" ${this.filterPriority === 'All' ? 'selected' : ''}>All Priorities</option>
                <option value="Critical" ${this.filterPriority === 'Critical' ? 'selected' : ''}>🚨 Critical</option>
                <option value="High" ${this.filterPriority === 'High' ? 'selected' : ''}>⚡ High</option>
                <option value="Medium" ${this.filterPriority === 'Medium' ? 'selected' : ''}>🔹 Medium</option>
                <option value="Low" ${this.filterPriority === 'Low' ? 'selected' : ''}>⚪ Low</option>
              </select>
            </div>
          </div>

          <!-- Assignee Filter Pills -->
          <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
            <span style="font-size: 11px; font-weight: 700; color: var(--text-muted, #64748b); text-transform: uppercase;">Engineer:</span>
            <button class="btn ${this.filterAssignee === 'All' ? 'btn-primary' : 'btn-secondary'} btn-sm" style="padding: 4px 10px; font-size: 11.5px; border-radius: 8px; font-weight: 700;" onclick="BoardView.filterBy('All')">
              All
            </button>
            ${employees.map(e => `
              <button class="btn ${this.filterAssignee === e.name ? 'btn-primary' : 'btn-secondary'} btn-sm" 
                      style="padding: 4px 8px; font-size: 11.5px; border-radius: 8px; display: flex; align-items: center; gap: 4px;" 
                      onclick="BoardView.filterBy('${e.name}')" 
                      title="${e.name} (${e.role})">
                <span style="font-weight: 700;">${e.initials || e.name.slice(0, 2).toUpperCase()}</span>
              </button>
            `).join('')}
          </div>

        </div>

        <!-- 4-Column Board Canvas -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;" class="kanban-grid">
          ${columns.map(col => {
            const colTasks = filteredTasks.filter(t => t.status === col.id || (col.id === 'Needs Attention' && t.status === 'Blocked'));
            const isAlertCol = col.id === 'Needs Attention';

            return `
              <div style="background: var(--surface, #f8faff); border: 1px solid var(--border, #e2e8f0); border-radius: 16px; padding: 14px; display: flex; flex-direction: column; gap: 12px; min-height: 560px; box-shadow: 0 1px 3px rgba(15,23,42,0.03);">
                
                <!-- Column Header -->
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 10px 8px; border-bottom: 2px solid ${col.color};">
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 28px; height: 28px; border-radius: 8px; background: ${col.bg}; border: 1px solid ${col.border}; display: flex; align-items: center; justify-content: center;">
                      <span class="material-symbols-outlined" style="font-size: 16px; color: ${col.color};">${col.icon}</span>
                    </div>
                    <div>
                      <span style="font-size: 13px; font-weight: 800; color: var(--navy, #0f2a6b); letter-spacing: -0.01em; text-transform: uppercase;">
                        ${col.label}
                      </span>
                    </div>
                  </div>
                  <span style="font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 9999px; background: ${isAlertCol ? '#fee2e2' : col.bg}; color: ${isAlertCol ? '#b91c1c' : col.color}; border: 1px solid ${col.border}; font-family: 'JetBrains Mono', monospace;">
                    ${colTasks.length}
                  </span>
                </div>

                <!-- Column Task Cards -->
                <div style="display: flex; flex-direction: column; gap: 12px; flex: 1;">
                  ${colTasks.map(task => {
                    const est = Number(task.estimatedHours) || 8;
                    const logged = Number(task.loggedHours) || 0;
                    const pct = est > 0 ? Math.min(100, Math.round((logged / est) * 100)) : 0;
                    const isCritical = task.priority === 'Critical';
                    const isHigh = task.priority === 'High';
                    const priorityColor = isCritical ? '#ef4444' : (isHigh ? '#f59e0b' : '#3b82f6');
                    const priorityBg = isCritical ? '#fef2f2' : (isHigh ? '#fffbeb' : '#eff6ff');
                    const priorityBorder = isCritical ? '#fecaca' : (isHigh ? '#fde68a' : '#bfdbfe');
                    const assignee = task.assigneeName || 'Unassigned';
                    const assigneeInitials = assignee.split(' ').map(n => n[0]).join('').slice(0, 2);

                    return `
                      <div class="card kanban-task-card" 
                           style="padding: 14px; cursor: pointer; border-radius: 12px; border: 1px solid var(--border, #e2e8f0); border-left: 4px solid ${priorityColor}; background: var(--surface-card, #ffffff); box-shadow: 0 2px 6px -1px rgba(15,23,42,0.05); transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);"
                           onmouseenter="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 20px -3px rgba(37,99,235,0.12)';"
                           onmouseleave="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 6px -1px rgba(15,23,42,0.05)';"
                           onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${task.id}' })">
                        
                        <!-- Top Metadata Row -->
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                          <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="font-size: 11px; font-weight: 700; color: #64748b; font-family: 'JetBrains Mono', monospace; background: #f8fafc; padding: 2px 5px; border-radius: 4px; border: 1px solid #e2e8f0;">
                              ${task.id}
                            </span>
                            <span style="font-size: 10px; font-weight: 700; color: ${priorityColor}; background: ${priorityBg}; border: 1px solid ${priorityBorder}; padding: 1px 6px; border-radius: 9999px;">
                              ${task.priority || 'Normal'}
                            </span>
                          </div>
                          
                          ${task.projectName ? `
                            <span style="font-size: 10px; font-weight: 600; color: #475569; background: #f1f5f9; padding: 2px 6px; border-radius: 4px; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${task.projectName}">
                              ${task.projectName}
                            </span>
                          ` : ''}
                        </div>

                        <!-- Deliverable Title -->
                        <h4 style="font-size: 13.5px; font-weight: 700; color: var(--navy, #0f2a6b); margin: 0 0 6px 0; line-height: 1.35; letter-spacing: -0.01em;">
                          ${task.title}
                        </h4>

                        <!-- Deliverable Description -->
                        <p style="font-size: 12px; color: var(--text-muted, #64748b); margin: 0 0 10px 0; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                          ${task.description || 'Sprint task deliverable'}
                        </p>

                        <!-- Skill Badge -->
                        ${task.requiredSkill ? `
                          <div style="margin-bottom: 10px;">
                            <span style="font-size: 10px; font-weight: 700; color: #2563eb; background: #eff6ff; border: 1px solid #dbeafe; padding: 2px 7px; border-radius: 5px; display: inline-flex; align-items: center; gap: 4px;">
                              <span class="material-symbols-outlined" style="font-size: 12px;">tune</span>
                              ${task.requiredSkill}
                            </span>
                          </div>
                        ` : ''}

                        <!-- Progress Bar & Logged Hours -->
                        <div style="margin-bottom: 10px; background: var(--surface, #f8fafc); padding: 6px 8px; border-radius: 8px; border: 1px solid var(--border-subtle, #f1f5f9);">
                          <div style="display: flex; justify-content: space-between; font-size: 10.5px; color: var(--text-muted, #64748b); margin-bottom: 4px;">
                            <span style="font-weight: 600;">Time Logged</span>
                            <span style="font-weight: 700; font-family: 'JetBrains Mono', monospace; color: var(--navy, #0f2a6b);">${logged}h / ${est}h (${pct}%)</span>
                          </div>
                          <div style="height: 4px; background: #e2e8f0; border-radius: 9999px; overflow: hidden;">
                            <div style="height: 100%; width: ${pct}%; background: ${pct === 100 ? '#10b981' : (isCritical ? '#ef4444' : '#2563eb')}; border-radius: 9999px;"></div>
                          </div>
                        </div>

                        <!-- Card Footer: Assignee & Direct Status Advance Controls -->
                        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border, #e2e8f0); padding-top: 8px;">
                          <!-- Assignee Pill -->
                          <div style="display: flex; align-items: center; gap: 6px;">
                            <div style="width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(135deg, #2563eb, #6366f1); color: #ffffff; font-size: 9.5px; font-weight: 800; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(37,99,235,0.25);">
                              ${assigneeInitials}
                            </div>
                            <span style="font-size: 11.5px; font-weight: 600; color: var(--text-main, #1e293b);">${assignee.split(' ')[0]}</span>
                          </div>

                          <!-- 1-Click Status Controls (Stop propagation) -->
                          <div style="display: flex; gap: 4px;" onclick="event.stopPropagation()">
                            ${col.id === 'To Do' ? `
                              <button class="btn btn-sm" style="padding: 3px 8px; font-size: 10.5px; font-weight: 700; background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; border-radius: 6px; display: flex; align-items: center; gap: 2px;" 
                                      title="Start Task Delivery" 
                                      onclick="SentirxStore.updateTaskStatus('${task.id}', 'In Progress')">
                                <span class="material-symbols-outlined" style="font-size: 13px;">play_arrow</span>
                                <span>Start</span>
                              </button>
                            ` : ''}

                            ${col.id === 'In Progress' ? `
                              <button class="btn btn-sm" style="padding: 3px 8px; font-size: 10.5px; font-weight: 700; background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; border-radius: 6px; display: flex; align-items: center; gap: 2px;" 
                                      title="Mark Deliverable Complete" 
                                      onclick="SentirxStore.updateTaskStatus('${task.id}', 'Done')">
                                <span class="material-symbols-outlined" style="font-size: 13px;">check</span>
                                <span>Done</span>
                              </button>
                            ` : ''}

                            ${col.id === 'Needs Attention' ? `
                              <button class="btn btn-sm" style="padding: 3px 8px; font-size: 10.5px; font-weight: 700; background: #fffbeb; color: #b45309; border: 1px solid #fde68a; border-radius: 6px; display: flex; align-items: center; gap: 2px;" 
                                      title="Reassign to Available Capacity" 
                                      onclick="SentirxStore.openModal('reassignModal', { taskId: '${task.id}' })">
                                <span class="material-symbols-outlined" style="font-size: 13px;">sync</span>
                                <span>Rebalance</span>
                              </button>
                            ` : ''}

                            ${col.id === 'Done' ? `
                              <span style="font-size: 10.5px; font-weight: 700; color: #16a34a; background: #f0fdf4; padding: 2px 6px; border-radius: 4px; display: flex; align-items: center; gap: 2px;">
                                <span class="material-symbols-outlined" style="font-size: 12px;">verified</span>
                                <span>Delivered</span>
                              </span>
                            ` : ''}
                          </div>
                        </div>

                      </div>
                    `;
                  }).join('')}

                  ${colTasks.length === 0 ? `
                    <div style="padding: 36px 14px; text-align: center; color: var(--text-subtle, #94a3b8); font-size: 12.5px; border: 1px dashed var(--border, #cbd5e1); border-radius: 12px; background: rgba(255,255,255,0.5);">
                      <span class="material-symbols-outlined" style="font-size: 24px; color: #cbd5e1; margin-bottom: 4px; display: block;">inbox</span>
                      No deliverables in ${col.label}
                    </div>
                  ` : ''}
                </div>

              </div>
            `;
          }).join('')}
        </div>

      </div>
    `;
  },

  filterBy(name) {
    this.filterAssignee = name;
    SentirxStore.notify();
  },

  filterProjectBy(projectName) {
    this.filterProject = projectName;
    SentirxStore.notify();
  },

  filterPriorityBy(priority) {
    this.filterPriority = priority;
    SentirxStore.notify();
  },

  searchTasks(query) {
    this.searchQuery = query;
    SentirxStore.notify();
  }
};

if (typeof globalThis !== 'undefined') {
  globalThis.BoardView = window.BoardView;
}
