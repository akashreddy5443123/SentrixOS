// View: Clean Home & Manager Home

window.HomeView = {
  render(state) {
    const { currentUser, projects, tasks, decisions, employees } = state;
    const pendingDecision = decisions.find(d => d.status === 'Pending') || decisions[0];
    const criticalTask = tasks.find(t => t.id === 'TK-402');
    const mainProject = projects[0] || {};

    return `
      <div class="content-canvas">
        <!-- Top Welcome Greeting & Live Status Banner -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">Welcome back, ${currentUser.name}</h1>
              <span class="status-indicator-pill">
                <span class="pulse-dot"></span>
                Live Environment
              </span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Here is what needs your attention today across active projects, team availability, and approvals.
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-primary btn-sm" onclick="window.location.hash='#planner'" style="background: linear-gradient(135deg, #4f46e5, #2563eb); border: none; box-shadow: 0 4px 14px -2px rgba(79, 70, 229, 0.38);">
              <span class="material-symbols-outlined" style="font-size: 18px;">psychology</span>
              Customer AI Planner
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('smartAssignModal')">
              <span class="material-symbols-outlined" style="font-size: 18px;">person_add</span>
              Smart Assign
            </button>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('newTaskModal')">
              <span class="material-symbols-outlined" style="font-size: 18px;">add</span>
              New Task
            </button>
          </div>
        </div>

        <!-- Core Value Proposition Banner: Customer Problem Ingestion & Cross-Project Resourcing -->
        <div class="card" style="padding: 20px 24px; background: linear-gradient(135deg, rgba(79,70,229,0.07) 0%, rgba(37,99,235,0.04) 100%); border-left: 4px solid var(--primary); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
          <div style="max-width: 780px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
              <span class="badge badge-ai" style="font-size: 11px;">Autonomous Business Ingestion</span>
              <span style="font-size: 15px; font-weight: 800; color: var(--text-main);">Customer Problem Ingestion & Autonomous Squad Resourcing</span>
            </div>
            <p style="font-size: 13px; color: var(--text-muted); margin: 0; line-height: 1.5;">
              Whenever a customer brings a problem, Sentirx OS collects requirements, synthesizes the overall architecture plan, and automatically shares engineers across projects based on free time vs heavy work, while strictly respecting holiday calendars.
            </p>
          </div>
          <button class="btn btn-primary" onclick="window.location.hash='#planner'">
            <span class="material-symbols-outlined" style="font-size: 18px;">rocket_launch</span>
            <span>Launch Customer AI Planner</span>
          </button>
        </div>

        <!-- Metric Stat Cards -->
        <div class="grid-cols-3">
          <div class="card" style="border-left: 4px solid var(--primary);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Active Projects</span>
              <span class="icon-btn" style="width: 28px; height: 28px; background: var(--primary-light); color: var(--primary); border: none;">
                <span class="material-symbols-outlined" style="font-size: 18px;">folder_open</span>
              </span>
            </div>
            <div style="font-size: 24px; font-weight: 700; color: var(--text-main);">${projects.length} Active</div>
            <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 4px;">
              <span style="color: var(--primary); font-weight: 600;">The Daily Roast</span> at ${mainProject.progress || 65}% completion
            </div>
          </div>

          <div class="card" style="border-left: 4px solid var(--warning);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Team Capacity</span>
              <span class="icon-btn" style="width: 28px; height: 28px; background: var(--warning-bg); color: var(--warning); border: none;">
                <span class="material-symbols-outlined" style="font-size: 18px;">group</span>
              </span>
            </div>
            <div style="font-size: 24px; font-weight: 700; color: var(--text-main);">${employees.length} Engineers</div>
            <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 4px;">
              ${(() => {
                const avgLoad = employees.length ? Math.round(employees.reduce((acc, e) => acc + (e.loadPercentage || 0), 0) / employees.length) : 70;
                const onLeave = employees.filter(e => e.leaveStatus && e.leaveStatus.isOnLeave);
                return `Overall ${avgLoad}% load · ${onLeave.length > 0 ? `<span style="color: var(--danger); font-weight: 600;">${onLeave.length} on leave (${onLeave[0].name.split(' ')[0]})</span>` : '<span style="color: var(--success); font-weight: 600;">All engineers active</span>'}`;
              })()}
            </div>
          </div>

          <div class="card" style="border-left: 4px solid ${(() => {
            const c = tasks.filter(t => t.status !== 'Done' && (t.flagReason || t.status === 'Needs Attention' || t.status === 'Blocked' || t.assigneeId === 'UNASSIGNED' || employees.some(e => (e.id === t.assigneeId || e.name === t.assigneeName) && e.leaveStatus && e.leaveStatus.isOnLeave)));
            return c.length > 0 ? 'var(--warning)' : 'var(--success)';
          })()};">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Allocation Health</span>
              <span class="icon-btn" style="width: 28px; height: 28px; background: var(--ai-bg); color: var(--ai-purple); border: none;">
                <span class="material-symbols-outlined" style="font-size: 18px;">tune</span>
              </span>
            </div>
            ${(() => {
              const conflicts = tasks.filter(t => t.status !== 'Done' && (t.flagReason || t.status === 'Needs Attention' || t.status === 'Blocked' || t.assigneeId === 'UNASSIGNED' || employees.some(e => (e.id === t.assigneeId || e.name === t.assigneeName) && e.leaveStatus && e.leaveStatus.isOnLeave)));
              if (conflicts.length > 0) {
                const score = Math.max(55, 100 - conflicts.length * 15);
                return `
                  <div style="font-size: 24px; font-weight: 700; color: var(--text-main);">${score}% Optimal</div>
                  <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 4px;">
                    <span style="color: var(--warning); font-weight: 600;">${conflicts.length} conflict${conflicts.length > 1 ? 's' : ''} flagged</span> · Ready to reallocate
                  </div>
                `;
              } else {
                return `
                  <div style="font-size: 24px; font-weight: 700; color: var(--success);">100% Optimal</div>
                  <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 4px;">
                    <span style="color: var(--success); font-weight: 600;">0 conflicts</span> · All constraints satisfied
                  </div>
                `;
              }
            })()}
          </div>
        </div>

        <!-- AI Critical Suggestion Card (Human-in-the-Loop) -->
        ${pendingDecision && pendingDecision.status === 'Pending' ? `
          <div class="card" style="border-left: 4px solid var(--ai-purple); background: var(--surface-card); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 8px;">
              <div style="display: flex; align-items: center; gap: 10px;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: var(--ai-bg); border: 1px solid var(--ai-border); display: flex; align-items: center; justify-content: center; color: var(--ai-purple);">
                  <span class="material-symbols-outlined fill" style="font-size: 20px;">auto_awesome</span>
                </div>
                <div>
                  <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--text-main);">AI Suggestion: ${pendingDecision.title}</h3>
                  <span class="badge badge-ai" style="margin-top: 3px;">Resource Optimization Agent</span>
                </div>
              </div>
              <span class="badge badge-warning">Action Required</span>
            </div>

            <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px; margin-bottom: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <div>
                <span style="font-size: 11.5px; font-weight: 700; color: var(--danger); text-transform: uppercase; display: flex; align-items: center; gap: 4px;">
                  <span class="material-symbols-outlined" style="font-size: 16px;">warning</span> Why?
                </span>
                <p style="font-size: 13px; color: var(--text-main); margin: 4px 0 0 0;">
                  ${pendingDecision.why}
                </p>
              </div>
              <div>
                <span style="font-size: 11.5px; font-weight: 700; color: var(--primary); text-transform: uppercase; display: flex; align-items: center; gap: 4px;">
                  <span class="material-symbols-outlined" style="font-size: 16px;">bolt</span> Suggested Action
                </span>
                <p style="font-size: 13px; color: var(--text-main); margin: 4px 0 0 0;">
                  ${pendingDecision.whatToDo}
                </p>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <span style="font-size: 12.5px; color: var(--text-muted);">
                Impact: ${pendingDecision.impact}
              </span>
              <div style="display: flex; align-items: center; gap: 8px;">
                <button class="btn btn-ghost btn-sm" onclick="SentirxStore.actOnDecision('${pendingDecision.id}', 'reject')">
                  Dismiss
                </button>
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('reassignModal', { taskId: '${pendingDecision.actionPayload ? pendingDecision.actionPayload.taskId : 'TK-402'}' })">
                  Edit Reassignment
                </button>
                <button class="btn btn-primary btn-sm" onclick="SentirxStore.actOnDecision('${pendingDecision.id}', 'approve')">
                  <span class="material-symbols-outlined" style="font-size: 18px;">check</span>
                  ${pendingDecision.actionPayload && pendingDecision.actionPayload.newAssigneeName ? `Approve (Reassign to ${pendingDecision.actionPayload.newAssigneeName})` : 'Approve Recommendation'}
                </button>
              </div>
            </div>
          </div>
        ` : `
          <div class="card" style="border-left: 4px solid var(--success); background: #fcfdfc; padding: 16px 20px;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <span class="material-symbols-outlined" style="color: var(--success); font-size: 24px;">task_alt</span>
                <div>
                  <h4 style="font-size: 14px; font-weight: 700; color: var(--text-main); margin: 0;">
                    All Resource Allocations Optimal
                  </h4>
                  <p style="font-size: 12.5px; color: var(--text-muted); margin: 2px 0 0 0;">
                    Zero unaddressed leave bottlenecks or milestone slips for Sprint 14.
                  </p>
                </div>
              </div>
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.recalculateAllocation()">
                <span class="material-symbols-outlined" style="font-size: 16px;">refresh</span>
                Verify CP-SAT Math
              </button>
            </div>
          </div>
        `}

        <!-- Active Project Overview: The Daily Roast Kanban -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border); flex-wrap: wrap; gap: 8px;">
            <div>
              <div style="display: flex; align-items: center; gap: 10px;">
                <h2 style="font-size: 18px; font-weight: 700; margin: 0;">The Daily Roast</h2>
                <span class="badge badge-info">Active · Week 6 of 8</span>
                <span class="badge ${tasks.some(t => t.flagReason || (t.id === 'TK-402' && t.assigneeName.includes('Rahul'))) ? 'badge-warning' : 'badge-success'}">
                  ${tasks.some(t => t.flagReason || (t.id === 'TK-402' && t.assigneeName.includes('Rahul'))) ? 'Needs Attention' : 'Healthy Velocity'}
                </span>
              </div>
              <p style="font-size: 13px; color: var(--text-muted); margin: 3px 0 0 0;">
                E-commerce platform for subscription coffee orders · Target Delivery: Nov 15
              </p>
            </div>
            <div style="display: flex; gap: 8px;">
              <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#board'">
                <span class="material-symbols-outlined" style="font-size: 16px;">view_kanban</span>
                Full Kanban
              </button>
              <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#allocation'">
                <span class="material-symbols-outlined" style="font-size: 16px;">manage_accounts</span>
                Team Allocation
              </button>
            </div>
          </div>

          <!-- Dynamic 4 Kanban Columns -->
          ${(() => {
            const todoTasks = tasks.filter(t => t.status === 'To Do');
            const inProgressTasks = tasks.filter(t => t.status === 'In Progress' && !t.flagReason && !(t.id === 'TK-402' && t.assigneeName.includes('Rahul')));
            const attentionTasks = tasks.filter(t => t.status === 'Needs Attention' || t.status === 'Blocked' || t.flagReason || (t.id === 'TK-402' && t.assigneeName.includes('Rahul')));
            const doneTasks = tasks.filter(t => t.status === 'Done');

            return `
              <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;" class="kanban-grid">
                <!-- To Do -->
                <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px; min-height: 220px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">To Do</span>
                    <span class="badge badge-neutral">${todoTasks.length}</span>
                  </div>
                  ${todoTasks.length === 0 ? '<div style="font-size: 12px; color: var(--text-muted); padding: 16px; text-align: center;">No items</div>' : ''}
                  ${todoTasks.map(task => `
                    <div class="card" style="padding: 12px; cursor: pointer;" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${task.id}' })">
                      <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                        <span style="font-size: 11px; font-weight: 700; color: var(--text-subtle);">${task.id}</span>
                        <span class="badge badge-info" style="font-size: 10px; padding: 1px 5px;">${task.assigneeName ? task.assigneeName.split(' ')[0] : 'Unassigned'}</span>
                      </div>
                      <h4 style="font-size: 13.5px; font-weight: 600; margin: 0 0 8px 0;">${task.title}</h4>
                      <div style="font-size: 11.5px; color: var(--text-muted); display: flex; justify-content: space-between;">
                        <span>Est: ${task.estimatedHours}h</span>
                        <span style="color: var(--primary);">View →</span>
                      </div>
                    </div>
                  `).join('')}
                </div>

                <!-- In Progress -->
                <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px; min-height: 220px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">In Progress</span>
                    <span class="badge badge-info">${inProgressTasks.length}</span>
                  </div>
                  ${inProgressTasks.length === 0 ? '<div style="font-size: 12px; color: var(--text-muted); padding: 16px; text-align: center;">No items</div>' : ''}
                  ${inProgressTasks.map(task => `
                    <div class="card" style="padding: 12px; cursor: pointer;" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${task.id}' })">
                      <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                        <span style="font-size: 11px; font-weight: 700; color: var(--text-subtle);">${task.id}</span>
                        <span class="badge badge-neutral" style="font-size: 10px; padding: 1px 5px;">${task.assigneeName ? task.assigneeName.split(' ')[0] : 'Unassigned'}</span>
                      </div>
                      <h4 style="font-size: 13.5px; font-weight: 600; margin: 0 0 8px 0;">${task.title}</h4>
                      <div style="font-size: 11.5px; color: var(--text-muted); display: flex; justify-content: space-between;">
                        <span>${task.loggedHours || 0}h / ${task.estimatedHours}h</span>
                        <span style="color: var(--primary);">View →</span>
                      </div>
                    </div>
                  `).join('')}
                </div>

                <!-- Needs Attention / Blocked -->
                <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px; min-height: 220px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--danger); text-transform: uppercase;">Needs Attention</span>
                    <span class="badge badge-danger">${attentionTasks.length}</span>
                  </div>
                  ${attentionTasks.length === 0 ? '<div style="font-size: 12px; color: var(--success); padding: 16px; text-align: center; font-weight: 600;">✓ 0 conflicts</div>' : ''}
                  ${attentionTasks.map(task => `
                    <div class="card" style="padding: 12px; border: 1.5px solid var(--danger); background: #fff; cursor: pointer;" onclick="SentirxStore.openModal('reassignModal', { taskId: '${task.id}' })">
                      <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                        <span style="font-size: 11px; font-weight: 700; color: var(--danger);">${task.id}</span>
                        <span class="badge badge-danger" style="font-size: 10px; padding: 1px 5px;">Due Thursday</span>
                      </div>
                      <h4 style="font-size: 13.5px; font-weight: 600; margin: 0 0 4px 0; color: var(--text-main);">${task.title}</h4>
                      <p style="font-size: 11px; color: var(--danger); margin: 0 0 8px 0;">
                        Assignee: ${task.assigneeName} (${task.flagReason || 'On Leave'})
                      </p>
                      <div style="padding-top: 6px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 11px;">
                        <span style="color: var(--primary); font-weight: 600;">Reassign Deliverable →</span>
                        <span style="color: var(--text-subtle);">Click to act</span>
                      </div>
                    </div>
                  `).join('')}
                </div>

                <!-- Done -->
                <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px; min-height: 220px; display: flex; flex-direction: column; gap: 8px;">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--success); text-transform: uppercase;">Done</span>
                    <span class="badge badge-success">${doneTasks.length}</span>
                  </div>
                  ${doneTasks.length === 0 ? '<div style="font-size: 12px; color: var(--text-muted); padding: 16px; text-align: center;">No items</div>' : ''}
                  ${doneTasks.map(task => `
                    <div class="card" style="padding: 12px; cursor: pointer; opacity: 0.88;" onclick="SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${task.id}' })">
                      <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                        <span style="font-size: 11px; font-weight: 700; color: var(--text-subtle);">${task.id}</span>
                        <span class="badge badge-success" style="font-size: 10px; padding: 1px 5px;">Verified</span>
                      </div>
                      <h4 style="font-size: 13.5px; font-weight: 600; margin: 0 0 8px 0; text-decoration: line-through; color: var(--text-muted);">${task.title}</h4>
                      <div style="font-size: 11.5px; color: var(--text-muted); display: flex; justify-content: space-between;">
                        <span>${task.assigneeName ? task.assigneeName.split(' ')[0] : 'Engineer'}</span>
                        <span style="color: var(--success);">100% Complete</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          })()}
        </div>

        <!-- Cross-Project Matrix (As Scoped in Architecture Doc) -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <div>
              <h2 style="font-size: 16px; font-weight: 700; margin: 0;">Cross-Project Team Allocation Matrix</h2>
              <p style="font-size: 12.5px; color: var(--text-muted); margin: 2px 0 0 0;">
                Live workload distribution across all engineers and active client projects.
              </p>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#directory'">
              View Full Team
            </button>
          </div>

          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
              <thead>
                <tr style="border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 12px; font-weight: 600;">
                  <th style="padding: 10px 12px;">EMPLOYEE</th>
                  <th style="padding: 10px 12px;">ROLE</th>
                  <th style="padding: 10px 12px;">THE DAILY ROAST</th>
                  <th style="padding: 10px 12px;">ALPHA HELIX</th>
                  <th style="padding: 10px 12px;">TOTAL LOAD</th>
                  <th style="padding: 10px 12px;">AVAILABILITY</th>
                  <th style="padding: 10px 12px; text-align: right;">ACTION</th>
                </tr>
              </thead>
              <tbody>
                ${employees.map(emp => `
                  <tr style="border-bottom: 1px solid var(--border-subtle);">
                    <td style="padding: 12px; font-weight: 600;">
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <span class="podium-rank" style="margin: 0; width: 28px; height: 28px; background: var(--primary-light); color: var(--primary); font-size: 11px;">
                          ${emp.initials || (emp.name ? emp.name.slice(0, 2).toUpperCase() : 'EM')}
                        </span>
                        <span>${emp.name}</span>
                        ${emp.stars ? `<span class="star-badge" style="font-size: 11px; padding: 1px 6px;">★ ${emp.stars}</span>` : ''}
                      </div>
                    </td>
                    <td style="padding: 12px; color: var(--text-muted);">${emp.role}</td>
                    <td style="padding: 12px;">
                      ${(emp.currentAllocations || []).find(a => a.project && a.project.includes('Daily Roast')) 
                        ? `<span class="badge badge-info">${(emp.currentAllocations || []).find(a => a.project && a.project.includes('Daily Roast')).percentage}%</span>` 
                        : '<span style="color: var(--text-subtle);">-</span>'}
                    </td>
                    <td style="padding: 12px;">
                      ${(emp.currentAllocations || []).find(a => a.project && a.project.includes('Alpha Helix')) 
                        ? `<span class="badge badge-neutral">${(emp.currentAllocations || []).find(a => a.project && a.project.includes('Alpha Helix')).percentage}%</span>` 
                        : '<span style="color: var(--text-subtle);">-</span>'}
                    </td>
                    <td style="padding: 12px;">
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <div class="progress-track" style="width: 70px;">
                          <div class="progress-fill ${emp.loadPercentage > 85 ? 'danger' : emp.loadPercentage > 60 ? 'warning' : 'success'}" style="width: ${emp.loadPercentage}%;"></div>
                        </div>
                        <span style="font-weight: 600; color: ${emp.loadPercentage > 85 ? 'var(--danger)' : 'var(--text-main)'};">${emp.loadPercentage}%</span>
                      </div>
                    </td>
                    <td style="padding: 12px;">
                      ${emp.leaveStatus && emp.leaveStatus.isOnLeave 
                        ? `<span class="badge badge-danger">🤒 ${emp.leaveStatus.leaveType || 'On Leave'}</span>` 
                        : emp.loadPercentage > 85 
                        ? `<span class="badge badge-warning">High Load</span>` 
                        : `<span class="badge badge-success">Available</span>`}
                    </td>
                    <td style="padding: 12px; text-align: right;">
                      <div style="display: flex; gap: 4px; justify-content: flex-end;">
                        ${emp.leaveStatus && emp.leaveStatus.isOnLeave ? `
                          <button class="btn btn-ghost btn-sm" style="color: var(--success);" onclick="SentirxStore.markEmployeeReturned('${emp.id}')" title="Mark Back Healthy / Active">
                            ✓ Active
                          </button>
                        ` : `
                          <button class="btn btn-ghost btn-sm" style="color: var(--danger);" onclick="SentirxStore.openModal('requestLeaveModal', { employeeId: '${emp.id}', defaultType: 'Sick Leave' })" title="Mark Sick / Leave">
                            🤒 Sick
                          </button>
                        `}
                        <button class="btn btn-ghost btn-sm" onclick="window.location.hash='#team-ops'" title="Inspect Task Progress">
                          Progress
                        </button>
                        <button class="btn btn-ghost btn-sm" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${emp.id}' })">
                          Assign →
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
};
