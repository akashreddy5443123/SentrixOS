// Sentirx OS - Modals & Drawers Component System (Resource Allocation)

var Modals = window.Modals = {
  render(state) {
    const { activeModal, activeDrawer, modalData, drawerData, employees, tasks, currentUser } = state;
    const currentTaskId = modalData && modalData.taskId ? modalData.taskId : 'TK-402';
    const taskToReassign = tasks.find(t => t.id === currentTaskId) || tasks.find(t => t.id === 'TK-402') || {};

    return `
      <!-- Reassignment Modal (Manager Resource Rebalancer) -->
      <div class="modal-backdrop ${activeModal === 'reassignModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog">
          <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="material-symbols-outlined" style="color: var(--primary);">person_swap</span>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Reassign Task & Resolve Conflict</h3>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
              <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Task to Reallocate</div>
              <div style="font-size: 14px; font-weight: 700; color: var(--text-main); margin-top: 2px;">
                ${taskToReassign.title || 'Payment API Integration'} (${taskToReassign.id || 'TK-402'})
              </div>
              <div style="font-size: 12px; color: var(--danger); font-weight: 600; margin-top: 2px;">
                Currently Assigned: ${taskToReassign.assigneeName || 'Rahul Sharma'} (Conflict / On Leave)
              </div>
            </div>

            <!-- Collision Alert -->
            <div style="padding: 12px; background: var(--warning-bg); border: 1px solid var(--warning-border); border-radius: var(--radius-md);">
              <div style="font-size: 12.5px; font-weight: 700; color: #92400e;">⚠️ Manager Allocation Collision Guard</div>
              <p style="font-size: 12px; color: #78350f; margin: 2px 0 0 0;">
                Reallocating this deliverable to an engineer with under 70% current load guarantees 0-day delay for the active sprint.
              </p>
            </div>

            <div class="form-group">
              <label class="form-label">Select Replacement Engineer (Available First)</label>
              <select id="reassignSelect" class="form-select">
                ${[...employees]
                  .filter(e => e.id !== taskToReassign.assigneeId)
                  .sort((a, b) => {
                    const aOut = (a.leaveStatus && a.leaveStatus.isOnLeave) ? 1 : 0;
                    const bOut = (b.leaveStatus && b.leaveStatus.isOnLeave) ? 1 : 0;
                    if (aOut !== bOut) return aOut - bOut;
                    return (a.loadPercentage || 0) - (b.loadPercentage || 0);
                  })
                  .map((e, idx) => {
                    const out = e.leaveStatus && e.leaveStatus.isOnLeave;
                    const tag = out ? `✕ UNAVAILABLE (${e.leaveStatus.leaveType || 'Leave'})` : (e.loadPercentage < 70 ? '★ Available & Optimal' : `${e.loadPercentage}% Load`);
                    return `
                      <option value="${e.id}" ${idx === 0 && !out ? 'selected' : ''}>
                        ${e.name} (${e.role}) — ${e.loadPercentage}% Load · ${tag}
                      </option>
                    `;
                  }).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Reallocation Rationale</label>
              <textarea id="reassignReason" class="form-textarea" rows="2" placeholder="Reassigned to balance workload and prevent milestone delay during medical leave."></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-primary btn-sm" onclick="Modals.executeReassignment('${taskToReassign.id || 'TK-402'}')">
              Confirm & Reallocate Deliverable
            </button>
          </div>
        </div>
      </div>

      <!-- Smart Assign Modal (Manager Capacity-Based Allocator) -->
      <div class="modal-backdrop ${activeModal === 'smartAssignModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog">
          <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="material-symbols-outlined" style="color: var(--primary);">manage_accounts</span>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Smart Workload Assignment & Collision Check</h3>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Select Engineer to Assign (Agent Availability Checked)</label>
              <select id="smartAssignEmp" class="form-select" onchange="Modals.updateAssigneeDetails(this.value)">
                ${[...employees]
                  .sort((a, b) => {
                    const aOut = (a.leaveStatus && a.leaveStatus.isOnLeave) ? 1 : 0;
                    const bOut = (b.leaveStatus && b.leaveStatus.isOnLeave) ? 1 : 0;
                    if (aOut !== bOut) return aOut - bOut;
                    return (a.loadPercentage || 0) - (b.loadPercentage || 0);
                  })
                  .map(e => {
                    const out = e.leaveStatus && e.leaveStatus.isOnLeave;
                    const statusTag = out ? `✕ UNAVAILABLE (${e.leaveStatus.leaveType || 'Leave'})` : ((e.loadPercentage || 0) >= 85 ? '⚠️ Overloaded' : '✓ Available');
                    return `
                      <option value="${e.id}" ${modalData && modalData.employeeId === e.id ? 'selected' : ''}>
                        ${e.name} — ${e.role} (${e.loadPercentage}% load · ${statusTag})
                      </option>
                    `;
                  }).join('')}
              </select>
            </div>

            <!-- Dynamic Collision Warning Container -->
            ${(() => {
              const targetEmp = employees.find(e => e.id === (modalData && modalData.employeeId)) || [...employees].sort((a, b) => ((a.leaveStatus && a.leaveStatus.isOnLeave) ? 1 : 0) - ((b.leaveStatus && b.leaveStatus.isOnLeave) ? 1 : 0) || (a.loadPercentage || 0) - (b.loadPercentage || 0))[0];
              const isOut = targetEmp && targetEmp.leaveStatus && targetEmp.leaveStatus.isOnLeave;
              const isHigh = targetEmp && (targetEmp.loadPercentage || 0) >= 85;
              const bg = isOut ? '#fef2f2' : (isHigh ? '#fffbeb' : '#f0fdf4');
              const bc = isOut ? '#fecaca' : (isHigh ? '#fde68a' : '#bbf7d0');
              const tc = isOut ? '#991b1b' : (isHigh ? '#92400e' : '#166534');
              const msg = !targetEmp
                ? 'Select an engineer to check live availability.'
                : isOut
                ? `<strong>⚠️ Hard Conflict:</strong> ${targetEmp.name} is unavailable (${targetEmp.leaveStatus.leaveType}: ${targetEmp.leaveStatus.dates}).`
                : isHigh
                ? `<strong>⚠️ Warning:</strong> ${targetEmp.name} is at ${targetEmp.loadPercentage}% load (above capacity ceiling).`
                : `<strong>✓ Safe &amp; Available:</strong> ${targetEmp.name} has ${Math.max(0, 100 - (targetEmp.loadPercentage || 0))}% free capacity and zero leave conflicts.`;
              return `
                <div id="smartAssignCollisionBox" style="padding: 12px; background: ${bg}; border: 1px solid ${bc}; border-radius: var(--radius-md);">
                  <div style="display: flex; align-items: center; gap: 6px; font-weight: 700; font-size: 12.5px; color: ${tc};">
                    <span class="material-symbols-outlined" style="font-size: 18px;">shield</span> Real-time Agent Availability Check
                  </div>
                  <p id="smartAssignCollisionText" style="font-size: 12px; color: ${tc}; margin: 4px 0 0 0;">
                    ${msg}
                  </p>
                </div>
              `;
            })()}

            <div class="form-group">
              <label class="form-label">Assign to Deliverable</label>
              <select id="smartAssignTask" class="form-select">
                ${tasks.map(t => `
                  <option value="${t.id}" ${t.id === 'TK-402' ? 'selected' : ''}>
                    ${t.id}: ${t.title} (${t.status}, Assigned: ${t.assigneeName})
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Estimated Allocation Hours</label>
              <input id="smartAssignHours" type="number" class="form-input" value="8" min="1" max="40">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-primary btn-sm" onclick="Modals.executeSmartAssign()">
              Assign Deliverable
            </button>
          </div>
        </div>
      </div>

      <!-- Request Leave Modal (Employee Self-Serve / Manager Sick & Leave Scheduler) -->
      <div class="modal-backdrop ${activeModal === 'requestLeaveModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog">
          <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="material-symbols-outlined" style="color: var(--danger);">sick</span>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Report Sick / Availability & Leave Request</h3>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <div style="padding: 12px; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-md); font-size: 12px; color: #1e40af;">
              <strong>Resource & Collision Guard:</strong> Marking an employee sick or on leave automatically checks active tasks and proposes safe replacements in the Decision Inbox.
            </div>

            <div class="form-group">
              <label class="form-label">Engineer</label>
              <select id="leaveEmpSelect" class="form-select">
                ${employees.map(e => {
                  const isMatch = (modalData && modalData.employeeId)
                    ? modalData.employeeId === e.id
                    : currentUser.name.includes(e.name.split(' ')[0]);
                  return `
                    <option value="${e.id}" ${isMatch ? 'selected' : ''}>
                      ${e.name} (${e.role}) — ${e.loadPercentage || 0}% load
                    </option>
                  `;
                }).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Leave / Health Status Type</label>
              <select id="leaveTypeSelect" class="form-select">
                ${['Sick Leave', 'Medical Leave', 'Planned Vacation', 'Personal Emergency', 'Comp Off'].map(lt => `
                  <option value="${lt}" ${(modalData && modalData.defaultType === lt) ? 'selected' : ''}>${lt}</option>
                `).join('')}
              </select>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="form-group">
                <label class="form-label">Dates Requested</label>
                <input id="leaveDatesInput" type="text" class="form-input" placeholder="e.g. Today - Fri, Oct 25" value="Thu, Oct 31 - Fri, Nov 01">
              </div>
              <div class="form-group">
                <label class="form-label">Expected Return Date</label>
                <input id="leaveReturnInput" type="text" class="form-input" placeholder="e.g. Mon, Nov 04" value="Mon, Nov 04">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Reason / Notes</label>
              <textarea id="leaveReasonInput" class="form-textarea" rows="2" placeholder="e.g. Down with fever; active sprint tasks need temporary cover."></textarea>
            </div>

            <label style="display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--text-main); cursor: pointer;">
              <input type="checkbox" id="leaveAutoFlagCheck" checked>
              <span>Auto-flag colliding active tasks &amp; propose CP-SAT replacement</span>
            </label>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-primary btn-sm" onclick="Modals.executeRequestLeave()">
              Submit & Update Squad Status
            </button>
          </div>
        </div>
      </div>

      <!-- Award Star Modal (Gamification & Recognition) -->
      <div class="modal-backdrop ${activeModal === 'awardStarModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog">
          <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="material-symbols-outlined" style="color: var(--gold); font-size: 22px;">military_tech</span>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Award Recognition Star</h3>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Recognize Engineer</label>
              <select id="starRecipient" class="form-select">
                ${employees.map(e => `
                  <option value="${e.id}" ${modalData && modalData.employeeId === e.id ? 'selected' : ''}>
                    ${e.name} (${e.role})
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Star Amount</label>
              <div style="display: flex; gap: 10px; font-size: 20px;">
                <label style="cursor: pointer;"><input type="radio" name="starCount" value="1" checked> ★ 1</label>
                <label style="cursor: pointer;"><input type="radio" name="starCount" value="2"> ★★ 2</label>
                <label style="cursor: pointer;"><input type="radio" name="starCount" value="3"> ★★★ 3</label>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Honorary Badge to Award</label>
              <select id="starBadge" class="form-select">
                <option value="🌟 Sprint Hero">🌟 Sprint Hero</option>
                <option value="⚡ Velocity MVP">⚡ Velocity MVP</option>
                <option value="🎯 100% On-Time">🎯 100% On-Time</option>
                <option value="🎨 Pixel Perfect">🎨 Pixel Perfect</option>
                <option value="🛡️ Zero Bug">🛡️ Zero Bug Shield</option>
                <option value="🤝 Team Catalyst">🤝 Team Catalyst</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Recognition Praise Note</label>
              <textarea id="starNote" class="form-textarea" rows="2" placeholder="e.g. Stepped up to unblock Payment API webhook listeners with zero delay!"></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-primary btn-sm" style="background: var(--gold); border-color: var(--gold); color: #fff;" onclick="Modals.executeStarAward()">
              Award Star & Celebrate ★
            </button>
          </div>
        </div>
      </div>

      <!-- New Task Modal -->
      <div class="modal-backdrop ${activeModal === 'newTaskModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Create New Deliverable</h3>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Task Title</label>
              <input id="newTaskTitle" type="text" class="form-input" placeholder="e.g. Implement OAuth Google SSO">
            </div>
            <div class="form-group">
              <label class="form-label">Project</label>
              <select id="newTaskProject" class="form-select">
                ${(SentirxStore.state.projects || []).map(p => `<option value="${p.id}">${p.name} (${p.client || 'Active'})</option>`).join('') || '<option value="PRJ-101">The Daily Roast</option>'}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Assignee</label>
              <select id="newTaskAssignee" class="form-select">
                ${employees.map(e => {
                  const sel = modalData && modalData.employeeId === e.id ? 'selected' : '';
                  const tag = (e.leaveStatus && e.leaveStatus.isOnLeave) ? ` — ⚠️ ${e.leaveStatus.leaveType}` : ` — ${e.loadPercentage || 0}% load`;
                  return `<option value="${e.id}" ${sel}>${e.name} (${e.role})${tag}</option>`;
                }).join('')}
              </select>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="form-group">
                <label class="form-label">Est. Hours</label>
                <input id="newTaskHours" type="number" class="form-input" value="8" min="1" max="80">
              </div>
              <div class="form-group">
                <label class="form-label">Priority</label>
                <select id="newTaskPriority" class="form-select">
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-primary btn-sm" onclick="Modals.executeCreateTask()">Create Task</button>
          </div>
        </div>
      </div>

      <!-- Edit Employee / Manage Resource Modal -->
      <div class="modal-backdrop ${activeModal === 'editEmployeeModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog" style="max-width: 520px;">
          ${(() => {
            const editEmp = employees.find(e => e.id === (modalData && modalData.employeeId)) || {};
            const skillList = (editEmp.skills || []).map(s => typeof s === 'string' ? s : s.name).join(', ');
            return `
              <div class="modal-header">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="material-symbols-outlined" style="color: var(--primary);">manage_accounts</span>
                  <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Manage Resource: ${editEmp.name || 'Employee'}</h3>
                </div>
                <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
              </div>
              <div class="modal-body">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                  <div class="form-group">
                    <label class="form-label">Role Title</label>
                    <input id="editEmpRole" type="text" class="form-input" value="${editEmp.role || ''}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Department</label>
                    <input id="editEmpDept" type="text" class="form-input" value="${editEmp.department || 'Engineering'}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Weekly Capacity (Hours)</label>
                    <input id="editEmpCapacity" type="number" class="form-input" value="${editEmp.capacityHours || 40}" min="8" max="60">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Current Load (%)</label>
                    <input id="editEmpLoad" type="number" class="form-input" value="${editEmp.loadPercentage || 50}" min="0" max="100">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Hourly Rate ($/hr)</label>
                    <input id="editEmpRate" type="number" class="form-input" value="${editEmp.hourlyRate || 95}" min="20" max="500">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Availability Status</label>
                    <select id="editEmpStatus" class="form-select">
                      <option value="Available" ${editEmp.status === 'Available' ? 'selected' : ''}>Available</option>
                      <option value="Heavy Load" ${editEmp.status === 'Heavy Load' ? 'selected' : ''}>Heavy Load</option>
                      <option value="Limited" ${editEmp.status === 'Limited' ? 'selected' : ''}>Limited Capacity</option>
                    </select>
                  </div>
                  <div class="form-group" style="grid-column: span 2;">
                    <label class="form-label">Technical Skills (comma-separated)</label>
                    <input id="editEmpSkills" type="text" class="form-input" value="${skillList}">
                  </div>
                </div>
              </div>
              <div class="modal-footer">
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
                <button class="btn btn-primary btn-sm" onclick="Modals.executeEditEmployee('${editEmp.id || ''}')">
                  Save Resource Changes
                </button>
              </div>
            `;
          })()}
        </div>
      </div>

      <!-- Add Employee / Manager Modal -->
      <div class="modal-backdrop ${activeModal === 'addEmployeeModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog" style="max-width: 540px;">
          <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="material-symbols-outlined" style="color: var(--primary);">person_add</span>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0;">Add Manager or Employee to Organization</h3>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input id="newEmpName" type="text" class="form-input" placeholder="e.g. Maya Lin" required>
              </div>
              <div class="form-group">
                <label class="form-label">Institutional Access Role *</label>
                <select id="newEmpAccountRole" class="form-select" onchange="Modals.onAccountRoleChange(this.value)">
                  <option value="Employee" ${(modalData && modalData.defaultAccountRole === 'Manager') ? '' : 'selected'}>💻 Employee (Developer / Member)</option>
                  <option value="Manager" ${(modalData && modalData.defaultAccountRole === 'Manager') ? 'selected' : ''}>👔 Manager (Squad Lead / Manager)</option>
                  <option value="Admin" ${(modalData && modalData.defaultAccountRole === 'Admin') ? 'selected' : ''}>👑 Admin (System Administrator)</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Job Title *</label>
                <select id="newEmpRole" class="form-select">
                  <option value="Engineering Manager">Engineering Manager</option>
                  <option value="Technical Program Manager">Technical Program Manager</option>
                  <option value="Senior Frontend Architect">Senior Frontend Architect</option>
                  <option value="Full-Stack Engineer" selected>Full-Stack Engineer</option>
                  <option value="Senior Backend Engineer">Senior Backend Engineer</option>
                  <option value="DevOps & Cloud Architect">DevOps & Cloud Architect</option>
                  <option value="Data & AI Engineer">Data & AI Engineer</option>
                  <option value="Product UI/UX Designer">Product UI/UX Designer</option>
                  <option value="QA & Performance Engineer">QA & Performance Engineer</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Department</label>
                <select id="newEmpDept" class="form-select">
                  <option value="Engineering" selected>Engineering</option>
                  <option value="Engineering Leadership">Engineering Leadership</option>
                  <option value="Platform & Infrastructure">Platform & Infrastructure</option>
                  <option value="Product & Design">Product & Design</option>
                  <option value="Quality Assurance">Quality Assurance</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Work Email</label>
                <input id="newEmpEmail" type="email" class="form-input" placeholder="e.g. maya.lin@sentirx.ai">
              </div>
              <div class="form-group">
                <label class="form-label">Initial Login Password</label>
                <input id="newEmpPassword" type="text" class="form-input" value="password123" placeholder="password123">
              </div>
              <div class="form-group" style="grid-column: span 2;">
                <label class="form-label">Key Technical Skills (comma-separated)</label>
                <input id="newEmpSkills" type="text" class="form-input" placeholder="e.g. React, TypeScript, GraphQL, Node.js" value="React, TypeScript, Node.js">
              </div>
              <div class="form-group">
                <label class="form-label">Weekly Capacity (Hours)</label>
                <input id="newEmpHours" type="number" class="form-input" value="40" min="10" max="60">
              </div>
              <div class="form-group">
                <label class="form-label">Hourly Rate ($/hr)</label>
                <input id="newEmpRate" type="number" class="form-input" value="110" min="30" max="300">
              </div>
            </div>
            <div style="padding: 10px 14px; background: var(--primary-light); border: 1px solid var(--primary-ring); border-radius: var(--radius-md); font-size: 12px; color: var(--primary); margin-top: 4px;">
              ⚡ <strong>Interconnected Provisioning:</strong> Adding a Manager or Employee immediately creates their login account, updates the squad roster, and connects them across Admin, Manager, and Employee views.
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-primary btn-sm" onclick="Modals.executeAddEmployee()">
              <span class="material-symbols-outlined" style="font-size: 16px;">add</span>
              Add Person to Squad
            </button>
          </div>
        </div>
      </div>

      <!-- Delete Employee Confirmation Modal -->
      <div class="modal-backdrop ${activeModal === 'deleteEmployeeModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        <div class="modal-dialog" style="max-width: 460px;">
          <div class="modal-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="material-symbols-outlined" style="color: var(--danger);">person_remove</span>
              <h3 style="font-size: 16px; font-weight: 700; margin: 0; color: var(--danger);">Remove Team Member</h3>
            </div>
            <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeModal()">✕</button>
          </div>
          <div class="modal-body">
            ${(() => {
              const empToDelete = employees.find(e => e.id === (modalData && modalData.employeeId)) || {};
              const empTasks = tasks.filter(t => t.assigneeId === empToDelete.id || t.assigneeName === empToDelete.name);
              return `
                <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); margin-bottom: 14px;">
                  <img src="${empToDelete.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" class="user-avatar" style="width: 44px; height: 44px;">
                  <div>
                    <div style="font-size: 15px; font-weight: 700; color: var(--text-main);">${empToDelete.name || 'Team Member'}</div>
                    <div style="font-size: 12px; color: var(--text-muted);">${empToDelete.role || ''} · ${empToDelete.department || ''}</div>
                  </div>
                </div>

                <div style="padding: 12px; background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: var(--radius-md); font-size: 12.5px; color: var(--danger); line-height: 1.5;">
                  <strong>⚠️ Warning:</strong> Are you sure you want to remove <strong>${empToDelete.name || 'this engineer'}</strong> from the squad roster?
                  ${empTasks.length > 0 ? `<div style="margin-top: 6px;">This engineer currently has <strong>${empTasks.length} active deliverable(s)</strong>. Removing them will automatically unassign these deliverables and alert the manager for rebalancing.</div>` : ''}
                </div>
              `;
            })()}
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeModal()">Cancel</button>
            <button class="btn btn-danger btn-sm" onclick="SentirxStore.deleteEmployee('${modalData && modalData.employeeId}')">
              <span class="material-symbols-outlined" style="font-size: 16px;">delete</span>
              Confirm & Remove Member
            </button>
          </div>
        </div>
      </div>

      <!-- Custom Dynamic Modal (e.g. Compensation Justification, New Invoice) -->
      <div class="modal-backdrop ${activeModal === 'customModal' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeModal()">
        ${activeModal === 'customModal' && modalData && modalData.html ? modalData.html : ''}
      </div>

      <!-- Task Details Drawer -->
      <div class="drawer-backdrop ${activeDrawer === 'taskDetailDrawer' ? 'active' : ''}" onclick="if(event.target === this) SentirxStore.closeDrawer()">
        <div class="drawer-panel">
          ${drawerData && drawerData.taskId ? Modals.renderTaskDrawerContent(drawerData.taskId, tasks) : ''}
        </div>
      </div>
    `;
  },

  renderTaskDrawerContent(taskId, tasks) {
    const task = tasks.find(t => t.id === taskId) || {};
    return `
      <div style="padding: 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
        <div>
          <span style="font-size: 11px; font-weight: 700; color: var(--text-subtle);">${task.id}</span>
          <h3 style="font-size: 16px; font-weight: 700; margin: 2px 0 0 0;">${task.title}</h3>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="SentirxStore.closeDrawer()">✕</button>
      </div>
      <div style="padding: 20px; flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 16px;">
        <div>
          <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Status</div>
          <div style="margin-top: 6px; display: flex; gap: 6px; flex-wrap: wrap;">
            ${['To Do', 'In Progress', 'Needs Attention', 'Done'].map(s => `
              <button class="btn ${task.status === s ? 'btn-primary' : 'btn-ghost'} btn-sm"
                      onclick="SentirxStore.updateTaskStatus('${task.id}', '${s}')">
                ${s}
              </button>
            `).join('')}
          </div>
        </div>
        <div>
          <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Allocated Assignee</div>
          <div style="font-weight: 600; font-size: 13.5px; margin-top: 4px; display: flex; align-items: center; justify-content: space-between;">
            <span>${task.assigneeName}</span>
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('reassignModal', { taskId: '${task.id}' })">
              Change Assignee
            </button>
          </div>
        </div>
        <div>
          <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Progress &amp; Effort Logging</div>
          <div style="font-size: 13px; color: var(--text-main); margin-top: 4px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
            <span>Estimated: <strong>${task.estimatedHours || 8}h</strong> | Logged: <strong>${task.loggedHours || 0}h</strong></span>
            <div style="display: flex; gap: 4px;">
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.quickLogTaskHours('${task.id}', 1)">+1h</button>
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.quickLogTaskHours('${task.id}', 2)">+2h</button>
              <button class="btn btn-secondary btn-sm" onclick="SentirxStore.quickLogTaskHours('${task.id}', 4)">+4h</button>
            </div>
          </div>
          ${task.flagReason ? `
            <div style="margin-top: 8px; padding: 8px 10px; background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: 6px; font-size: 12px; color: var(--danger); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
              <span>⚠️ ${task.flagReason}</span>
              <button class="btn btn-ghost btn-sm" style="font-size: 11px;" onclick="SentirxStore.clearTaskBlocker('${task.id}')">Clear Flag</button>
            </div>
          ` : `
            <div style="margin-top: 8px;">
              <button class="btn btn-ghost btn-sm" style="color: var(--danger); padding: 3px 8px; font-size: 11.5px;" onclick="SentirxStore.flagTaskBlocker('${task.id}')">
                🚨 Flag Blocker / Needs Attention
              </button>
            </div>
          `}
        </div>
        <div>
          <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Description</div>
          <p style="font-size: 13px; color: var(--text-main); margin: 4px 0 0 0; line-height: 1.5;">${task.description || 'Sprint deliverable.'}</p>
        </div>

        <!-- Comment Thread -->
        <div style="border-top: 1px solid var(--border); padding-top: 16px;">
          <h4 style="font-size: 13.5px; font-weight: 700; margin: 0 0 10px 0;">Workload Notes & Comments</h4>
          <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px;">
            ${(task.comments || []).map(c => `
              <div style="padding: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); font-size: 12.5px;">
                <div style="display: flex; justify-content: space-between; font-weight: 600; color: var(--primary); margin-bottom: 2px;">
                  <span>${c.author}</span>
                  <span style="font-size: 11px; color: var(--text-subtle);">${c.time}</span>
                </div>
                <div>${c.text}</div>
              </div>
            `).join('')}
          </div>
          <div style="display: flex; gap: 8px;">
            <input type="text" id="taskCommentInput" class="form-input" placeholder="Type a collaborative note (press Enter)..." onkeydown="if(event.key === 'Enter') { SentirxStore.addTaskComment('${task.id}', SentirxStore.state.currentUser.name, this.value); this.value = ''; }">
            <button class="btn btn-primary btn-sm" onclick="const inp = document.getElementById('taskCommentInput'); if(inp) { SentirxStore.addTaskComment('${task.id}', SentirxStore.state.currentUser.name, inp.value); inp.value = ''; }">
              Post
            </button>
          </div>
        </div>
      </div>
      <div style="padding: 16px 20px; border-top: 1px solid var(--border); background: var(--surface); display: flex; justify-content: flex-end; gap: 8px;">
        <button class="btn btn-secondary btn-sm" onclick="SentirxStore.closeDrawer()">
          Close
        </button>
      </div>
    `;
  },

  updateAssigneeDetails(empId) {
    const emp = SentirxStore.state.employees.find(e => e.id === empId);
    const box = document.getElementById('smartAssignCollisionBox');
    const text = document.getElementById('smartAssignCollisionText');
    if (!emp || !box || !text) return;

    if (emp.leaveStatus && emp.leaveStatus.isOnLeave) {
      box.style.background = '#fef2f2';
      box.style.borderColor = '#fecaca';
      text.style.color = '#991b1b';
      text.innerHTML = `<strong>⚠️ Hard Conflict:</strong> ${emp.name} is on scheduled ${emp.leaveStatus.leaveType} (${emp.leaveStatus.dates}). Assignments will cause immediate sprint delay.`;
    } else if (emp.loadPercentage > 80) {
      box.style.background = '#fffbeb';
      box.style.borderColor = '#fde68a';
      text.style.color = '#92400e';
      text.innerHTML = `<strong>⚠️ Warning:</strong> ${emp.name} already has ${emp.loadPercentage}% committed workload. Additional assignments will exceed capacity threshold.`;
    } else {
      box.style.background = '#f0fdf4';
      box.style.borderColor = '#bbf7d0';
      text.style.color = '#166534';
      text.innerHTML = `<strong>✓ Safe to Assign:</strong> ${emp.name} has ${(100 - emp.loadPercentage)}% free capacity and zero leave conflicts.`;
    }
  },

  executeReassignment(taskId) {
    const newEmpId = document.getElementById('reassignSelect').value;
    const reason = document.getElementById('reassignReason').value;
    SentirxStore.reassignTask(taskId || 'TK-402', newEmpId, reason);
  },

  executeSmartAssign() {
    const empId = document.getElementById('smartAssignEmp').value;
    const taskId = document.getElementById('smartAssignTask').value;
    const hours = parseInt(document.getElementById('smartAssignHours').value || '8', 10);
    SentirxStore.smartAssign(empId, taskId, hours);
  },

  executeRequestLeave() {
    const empId = document.getElementById('leaveEmpSelect').value;
    const leaveType = document.getElementById('leaveTypeSelect').value;
    const dates = document.getElementById('leaveDatesInput').value;
    const returnDate = (document.getElementById('leaveReturnInput')?.value || 'Next Monday').trim();
    const reason = document.getElementById('leaveReasonInput').value;
    const autoFlag = document.getElementById('leaveAutoFlagCheck')?.checked ?? true;
    const role = (SentirxStore.state.currentUser && SentirxStore.state.currentUser.role) || 'Manager';
    const approvalStatus = (role === 'Manager' || role === 'Admin') ? 'Approved' : 'Pending';
    SentirxStore.requestLeave(empId, leaveType, dates, reason, returnDate, approvalStatus, autoFlag);
  },

  executeEditEmployee(empId) {
    if (!empId) return;
    const role = document.getElementById('editEmpRole')?.value.trim();
    const department = document.getElementById('editEmpDept')?.value.trim();
    const capacityHours = parseInt(document.getElementById('editEmpCapacity')?.value || '40', 10);
    const loadPercentage = parseInt(document.getElementById('editEmpLoad')?.value || '50', 10);
    const hourlyRate = parseFloat(document.getElementById('editEmpRate')?.value || '95');
    const status = document.getElementById('editEmpStatus')?.value || 'Available';
    const skills = document.getElementById('editEmpSkills')?.value || '';
    SentirxStore.updateEmployee(empId, { role, department, capacityHours, loadPercentage, hourlyRate, status, skills });
  },

  executeStarAward() {
    const empId = document.getElementById('starRecipient').value;
    const stars = parseInt(document.querySelector('input[name="starCount"]:checked').value, 10);
    const badge = document.getElementById('starBadge').value;
    const note = document.getElementById('starNote').value;

    SentirxStore.awardStar(empId, stars, badge, note);
    SentirxStore.closeModal();
  },

  async executeCreateTask() {
    const titleInput = document.getElementById('newTaskTitle');
    const title = titleInput ? titleInput.value.trim() : '';
    if (!title) {
      SentirxStore.showToast('Please enter a deliverable title');
      return;
    }
    const assigneeId = document.getElementById('newTaskAssignee').value;
    const projectSelect = document.getElementById('newTaskProject');
    const projectId = projectSelect ? projectSelect.value : 'PRJ-101';
    const proj = (SentirxStore.state.projects || []).find(p => p.id === projectId);
    const emp = SentirxStore.state.employees.find(e => e.id === assigneeId);
    const hours = parseInt(document.getElementById('newTaskHours').value || '8', 10);
    const priority = document.getElementById('newTaskPriority').value;
    const newId = `TK-${400 + SentirxStore.state.tasks.length + 1}`;
    const isAssigneeOnLeave = !!(emp && emp.leaveStatus && emp.leaveStatus.isOnLeave);

    const newTaskObj = {
      id: newId,
      projectId: projectId,
      projectName: proj ? proj.name : 'The Daily Roast',
      title,
      description: "Sprint deliverable allocated by engineering manager.",
      status: isAssigneeOnLeave ? "Needs Attention" : "To Do",
      assigneeId,
      assigneeName: emp ? emp.name : "Unassigned",
      estimatedHours: hours,
      loggedHours: 0,
      priority: priority || "Normal",
      deadline: "2024-11-15",
      ...(isAssigneeOnLeave ? { flagReason: `Assigned while ${emp.name} is on ${emp.leaveStatus.leaveType}` } : {}),
      comments: []
    };

    SentirxStore.state.tasks.push(newTaskObj);

    if (emp) {
      emp.loadPercentage = Math.min(100, (emp.loadPercentage || 50) + Math.round((hours / 40) * 100));
    }

    try {
      if (window.api) {
        await window.api.post('/tasks', newTaskObj);
      }
    } catch (e) {
      console.warn("Task creation error (local fallback active):", e);
    }

    SentirxStore.showToast(`Deliverable ${newId} created & assigned to ${emp ? emp.name : 'team member'}!`);
    SentirxStore.closeModal();
    SentirxStore.notify();
  },

  onAccountRoleChange(accountRole) {
    const roleSel = document.getElementById('newEmpRole');
    const deptSel = document.getElementById('newEmpDept');
    if (accountRole === 'Manager') {
      if (roleSel) roleSel.value = 'Engineering Manager';
      if (deptSel) deptSel.value = 'Engineering Leadership';
    } else if (accountRole === 'Employee') {
      if (roleSel) roleSel.value = 'Full-Stack Engineer';
      if (deptSel) deptSel.value = 'Engineering';
    }
  },

  executeAddEmployee() {
    const nameInp = document.getElementById('newEmpName');
    const name = nameInp ? nameInp.value.trim() : '';
    if (!name) {
      SentirxStore.showToast('Please enter full name.');
      return;
    }
    const accountRole = document.getElementById('newEmpAccountRole')?.value || 'Employee';
    const role = document.getElementById('newEmpRole').value;
    const department = document.getElementById('newEmpDept').value;
    const email = document.getElementById('newEmpEmail').value || `${name.toLowerCase().replace(/\s+/g, '.')}@sentirx.ai`;
    const password = document.getElementById('newEmpPassword')?.value || 'password123';
    const skillsStr = document.getElementById('newEmpSkills').value || 'Fullstack, API Development';
    const skills = skillsStr.split(',').map(s => s.trim()).filter(Boolean);
    const capacityHours = parseInt(document.getElementById('newEmpHours').value, 10) || 40;
    const hourlyRate = parseFloat(document.getElementById('newEmpRate').value) || 95.0;

    SentirxStore.addEmployee({
      name,
      accountRole,
      role,
      department,
      email,
      password,
      skills,
      capacityHours,
      hourlyRate
    });
  }
};

if (typeof globalThis !== 'undefined') {
  globalThis.Modals = window.Modals;
}
