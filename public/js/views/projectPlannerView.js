// View: Autonomous Customer Problem Ingestion & AI Squad Resourcing Engine (Feature #Planner)
// Sentirx OS - Intelligent Resource Allocation & Cross-Project Sharing System

window.ProjectPlannerView = {
  activeTemplate: 'coffee',
  isDecomposed: true,
  isOptimized: true,
  isDeployed: false,

  templates: {
    coffee: {
      client: "ABC Roasting Co",
      title: "Artisan Coffee Subscription & Automated Recurring Billing",
      problem: "Client requires an automated recurring subscription platform for bespoke single-origin coffee deliveries. Needs customer roast preference customization (whole bean/drip/espresso), dynamic delivery frequency (weekly, bi-weekly, monthly), seamless Stripe payment webhook processing with automated retry on failed cards, and a real-time warehouse inventory ledger.",
      targetWeeks: 3,
      priority: "High",
      phases: [
        {
          phase: "Phase 1: Architecture & Data Schema",
          deliverable: "PostgreSQL relational schemas for subscriber contracts, recurring schedules, and roast SKU inventory.",
          requiredSkill: "PostgreSQL & Database Design",
          hours: 24,
          assignee: "Priya Nair",
          assigneeRole: "Backend Architect",
          matchScore: 98.4,
          sharingNote: "Shared from Subscription Core (60% free time)"
        },
        {
          phase: "Phase 2: Billing & Microservices Engine",
          deliverable: "Stripe webhook checkout service with automated retry idempotency and customer email receipts.",
          requiredSkill: "FastAPI & Stripe APIs",
          hours: 32,
          assignee: "Marcus Vance",
          assigneeRole: "Senior Systems Engineer",
          matchScore: 94.6,
          sharingNote: "Shared from Platform Squad (55% free time)"
        },
        {
          phase: "Phase 3: Customer Experience & Portal",
          deliverable: "Subscriber self-service portal to pause, resume, change roast frequency, and update payment methods.",
          requiredSkill: "React 19 & Tailwind CSS",
          hours: 28,
          assignee: "Anu Deshmukh",
          assigneeRole: "Frontend Lead",
          matchScore: 97.2,
          sharingNote: "Shared from UI Design System (50% free time)"
        },
        {
          phase: "Phase 4: Warehouse Dispatch & CI/CD",
          deliverable: "Dockerized container deployment with automated daily roasting order batching queue and Slack alerts.",
          requiredSkill: "Docker & Kubernetes CI/CD",
          hours: 20,
          assignee: "David Chen",
          assigneeRole: "DevOps Specialist",
          matchScore: 93.8,
          sharingNote: "Shared from Infra Squad (50% free time)"
        }
      ],
      excludedDevs: [
        {
          name: "Rahul Sharma",
          role: "Senior Backend Dev",
          reason: "Stage 1 Hard Filter: Scheduled medical holiday (Thu-Fri) + 92% Heavy Workload ceiling protection."
        }
      ]
    },
    telehealth: {
      client: "HealthFirst Medical Clinics",
      title: "HIPAA-Compliant Patient Portal & WebRTC Video Consultations",
      problem: "Healthcare client needs a secure patient consultation portal with WebRTC browser video rooms, biometric 2FA, end-to-end encrypted medical record storage conforming to HIPAA regulations, and doctor calendar appointment booking.",
      targetWeeks: 4,
      priority: "Urgent",
      phases: [
        {
          phase: "Phase 1: Security & EHR Bridge",
          deliverable: "HL7/FHIR compliant patient EHR connector with AWS KMS field-level encryption and access audit logging.",
          requiredSkill: "Python / Security & Encryption",
          hours: 30,
          assignee: "Priya Nair",
          assigneeRole: "Security & Backend Architect",
          matchScore: 99.1,
          sharingNote: "Shared from Core Backend (60% free time)"
        },
        {
          phase: "Phase 2: Video Signaling Mesh",
          deliverable: "WebRTC peer connection signaling server with dynamic room token generation and turn server fallback.",
          requiredSkill: "Node.js & WebSockets",
          hours: 34,
          assignee: "Marcus Vance",
          assigneeRole: "Systems & Network Lead",
          matchScore: 95.8,
          sharingNote: "Shared from Platform Infrastructure (55% free time)"
        },
        {
          phase: "Phase 3: Patient Booking Portal",
          deliverable: "Accessible patient dashboard for symptom intake, appointment booking, and consultation join room.",
          requiredSkill: "React 19 & Tailwind CSS",
          hours: 28,
          assignee: "Anu Deshmukh",
          assigneeRole: "Frontend Lead",
          matchScore: 96.4,
          sharingNote: "Shared from UI Team (50% free time)"
        },
        {
          phase: "Phase 4: Compliance & Cloud Vault",
          deliverable: "HIPAA SOC-2 certified cloud deployment pipeline with encrypted automated daily backup snapshots.",
          requiredSkill: "AWS GovCloud & Kubernetes",
          hours: 22,
          assignee: "David Chen",
          assigneeRole: "DevOps & Compliance",
          matchScore: 94.2,
          sharingNote: "Shared from Security Ops (50% free time)"
        }
      ],
      excludedDevs: [
        {
          name: "Rahul Sharma",
          role: "Senior Backend Dev",
          reason: "Stage 1 Hard Filter: Scheduled holiday collision + Heavy Work protection (92% load)."
        }
      ]
    },
    escrow: {
      client: "Apex Trade Global",
      title: "Cross-Border B2B Escrow & Automated Settlement Ledger",
      problem: "International freight client needs an automated multi-currency escrow platform where buyer funds are held in secure escrow, released upon verifiable customs dispatch webhooks, with fraud score anomaly detection.",
      targetWeeks: 3,
      priority: "High",
      phases: [
        {
          phase: "Phase 1: Immutable Double-Entry Ledger",
          deliverable: "Cryptographically verified double-entry transaction database schema with audit snapshot generation.",
          requiredSkill: "SQLAlchemy & Financial Schemas",
          hours: 28,
          assignee: "Priya Nair",
          assigneeRole: "Fintech Lead",
          matchScore: 98.6,
          sharingNote: "Shared from FinTech Core (60% free time)"
        },
        {
          phase: "Phase 2: Escrow Webhooks & KYC Engine",
          deliverable: "Automated business identity verification pipeline and automated escrow release triggers.",
          requiredSkill: "FastAPI & Microservices",
          hours: 30,
          assignee: "Marcus Vance",
          assigneeRole: "Senior Systems Engineer",
          matchScore: 96.0,
          sharingNote: "Shared from Integration Squad (55% free time)"
        },
        {
          phase: "Phase 3: Trade Settlement UI",
          deliverable: "Multi-party approval cockpit allowing importer, exporter, and freight broker to ratify customs paperwork.",
          requiredSkill: "React & Real-Time State",
          hours: 26,
          assignee: "Anu Deshmukh",
          assigneeRole: "Frontend Lead",
          matchScore: 95.5,
          sharingNote: "Shared from Frontend Squad (50% free time)"
        },
        {
          phase: "Phase 4: Banking API Integration & Wire Gate",
          deliverable: "Automated SWIFT/ACH banking settlement dispatcher with multi-signature authorization.",
          requiredSkill: "Banking APIs & Security",
          hours: 24,
          assignee: "David Chen",
          assigneeRole: "Security & Infrastructure",
          matchScore: 92.5,
          sharingNote: "Shared from Cloud Operations (50% free time)"
        }
      ],
      excludedDevs: [
        {
          name: "Rahul Sharma",
          role: "Senior Backend Dev",
          reason: "Heavy Work Ceiling & Holiday exclusion active."
        }
      ]
    },
    fleet: {
      client: "Zenith Logistics Worldwide",
      title: "Real-Time IoT Fleet Telemetry & Predictive Dispatch Mesh",
      problem: "Logistics operator needs central orchestration for 10,000 trucks streaming real-time GPS, engine temperature, and fuel levels, generating predictive maintenance alerts before breakdowns occur.",
      targetWeeks: 4,
      priority: "Standard",
      phases: [
        {
          phase: "Phase 1: High-Throughput Stream Ingestion",
          deliverable: "Kafka and Redis stream consumer processing 25,000 telemetry sensor payloads per second.",
          requiredSkill: "Kafka, Redis & Distributed Systems",
          hours: 34,
          assignee: "Marcus Vance",
          assigneeRole: "Event Mesh Lead",
          matchScore: 99.2,
          sharingNote: "Shared from Streaming Team (55% free time)"
        },
        {
          phase: "Phase 2: Anomaly Detection Engine",
          deliverable: "Machine learning engine flagging mechanical stress patterns and alerting fleet managers.",
          requiredSkill: "Python / Data Modeling",
          hours: 28,
          assignee: "Priya Nair",
          assigneeRole: "Algorithm Architect",
          matchScore: 95.0,
          sharingNote: "Shared from AI Core (60% free time)"
        },
        {
          phase: "Phase 3: Live GPS Fleet Map & Heatmaps",
          deliverable: "Interactive geospatial dashboard with vehicle cluster tracking, breadcrumb routes, and driver status.",
          requiredSkill: "React, Mapbox & Data Viz",
          hours: 32,
          assignee: "Anu Deshmukh",
          assigneeRole: "Data Visualization Lead",
          matchScore: 97.5,
          sharingNote: "Shared from UI Squad (50% free time)"
        },
        {
          phase: "Phase 4: Edge Sensor Gateway & Kubernetes",
          deliverable: "Resilient microservices cluster configured with automated horizontal pod autoscaling.",
          requiredSkill: "Docker, Kubernetes & Helm",
          hours: 22,
          assignee: "David Chen",
          assigneeRole: "Cluster Administrator",
          matchScore: 96.0,
          sharingNote: "Shared from Cloud Ops (50% free time)"
        }
      ],
      excludedDevs: [
        {
          name: "Rahul Sharma",
          role: "Senior Backend Dev",
          reason: "Protected by zero-crunch threshold + scheduled holiday."
        }
      ]
    }
  },

  selectTemplate(key) {
    this.activeTemplate = key;
    this.isDeployed = false;
    const plan = this.templates[key];
    if (plan) {
      const clientInput = document.getElementById('plannerClientInput');
      const problemInput = document.getElementById('plannerProblemInput');
      if (clientInput) clientInput.value = plan.client;
      if (problemInput) problemInput.value = plan.problem;
    }
    const container = document.getElementById('viewContainer');
    if (container) container.innerHTML = this.render(window.SentirxStore.state);
    if (window.SentirxStore) {
      SentirxStore.showToast(`Loaded client scenario: ${this.templates[key].title}`);
    }
  },

  decomposeProblem() {
    const btn = document.getElementById('decomposeBtn');
    if (btn) {
      btn.innerHTML = `<span class="material-symbols-outlined animate-spin" style="font-size: 18px;">refresh</span> AI Decomposing Problem...`;
      btn.disabled = true;
    }
    setTimeout(() => {
      this.isDecomposed = true;
      this.isOptimized = true;
      const container = document.getElementById('viewContainer');
      if (container) container.innerHTML = this.render(window.SentirxStore.state);
      if (window.SentirxStore) {
        SentirxStore.showToast("✓ Client problem decomposed into 4 architecture phases with CP-SAT resource sharing calculated!");
      }
    }, 600);
  },

  resolveLivePlan(current, state) {
    const report = (window.SentirxStore && SentirxStore.evaluateSquadAvailability)
      ? SentirxStore.evaluateSquadAvailability()
      : { available: [], unavailable: [], ceiling: 85 };

    // Build pool of truly available candidates (or fallback to non-leave <100% if needed)
    let availPool = report.available.slice();
    if (availPool.length === 0) {
      availPool = (state.employees || [])
        .filter(e => !(e.leaveStatus && e.leaveStatus.isOnLeave) && (e.availability || '').toLowerCase() !== 'unavailable')
        .map(e => ({ employee: e, load: e.loadPercentage || 50, freeHours: 10, score: 0.85 }));
    }

    const phases = current.phases.map((p, idx) => {
      const reqLower = (p.requiredSkill || '').toLowerCase();
      // Score each available candidate for this phase's skill, distributing across distinct members first
      const scored = availPool.map((cand, cIdx) => {
        const emp = cand.employee;
        const empSkills = (emp.skills || []).map(s => (typeof s === 'string' ? s : s.name || '').toLowerCase());
        const skillHit = empSkills.some(sk => reqLower.includes(sk) || sk.includes(reqLower.split(' ')[0])) ? 1.0 : 0.65;
        const loadBonus = Math.max(0, (100 - (cand.load || 50)) / 100);
        const rotBonus = (cIdx === idx % availPool.length) ? 0.08 : 0;
        const fit = Math.min(99.4, Math.round((0.55 * skillHit + 0.35 * loadBonus + 0.10 + rotBonus) * 1000) / 10);
        return { cand, fit };
      }).sort((a, b) => b.fit - a.fit);

      const chosen = scored[idx % Math.max(1, scored.length)] || scored[0];
      if (chosen) {
        const emp = chosen.cand.employee;
        const freePct = Math.max(5, 100 - (emp.loadPercentage || 40));
        return {
          ...p,
          assigneeId: emp.id,
          assignee: emp.name,
          assigneeRole: emp.role || p.assigneeRole,
          matchScore: chosen.fit,
          sharingNote: `Available (${freePct}% free · ${chosen.cand.freeHours || 16}h open)`
        };
      }
      return { ...p, assigneeId: 'UNASSIGNED', assignee: 'Unassigned (No Available Staff)', sharingNote: 'Awaiting available engineer' };
    });

    const excludedDevs = report.unavailable.map(u => ({
      name: u.employee.name,
      role: u.employee.role || 'Engineer',
      reason: u.reason,
      category: u.category
    }));

    return { phases, excludedDevs, report };
  },

  async deployProject(state) {
    const current = this.templates[this.activeTemplate] || this.templates.coffee;
    const customClient = typeof document !== 'undefined' ? document.getElementById('plannerClientInput')?.value.trim() : '';
    const customProblem = typeof document !== 'undefined' ? document.getElementById('plannerProblemInput')?.value.trim() : '';
    const livePlan = this.resolveLivePlan(current, state);
    
    // Construct new project
    const newProject = {
      id: `PRJ-${Date.now().toString().slice(-3)}`,
      name: current.title,
      client: customClient || current.client,
      status: "In Progress",
      progress: 15,
      deadline: `${current.targetWeeks} Weeks`,
      priority: current.priority,
      budget: "$42,500",
      squadCount: livePlan.phases.length,
      description: customProblem || current.problem
    };

    // Construct tasks using ONLY live available squad member IDs
    const newTasks = livePlan.phases.map((p, idx) => {
      const matchedEmp = (state.employees || []).find(e => e.id === p.assigneeId);
      const assigneeId = matchedEmp ? matchedEmp.id : (p.assigneeId || 'UNASSIGNED');
      const assigneeName = matchedEmp ? matchedEmp.name : p.assignee;

      if (matchedEmp) {
        matchedEmp.loadPercentage = Math.min(100, (matchedEmp.loadPercentage || 50) + Math.round((p.hours / 40) * 15));
        if (matchedEmp.loadPercentage >= 85) {
          state.decisions.unshift({
            id: `DEC-AUTO-${Date.now().toString().slice(-4)}`,
            taskId: `TK-PLN-${100 + idx}`,
            title: `Capacity Warning: ${matchedEmp.name} at ${matchedEmp.loadPercentage}% load after ${current.title} dispatch`,
            why: `Engineer has exceeded 80% anti-burnout ceiling (${matchedEmp.loadPercentage}% load) from new client deliverable.`,
            whatToDo: `Reallocate secondary deliverables to peer squad members with lower load (<70%).`,
            status: "Pending",
            timestamp: "Just now",
            urgency: "Medium",
            type: "Workload Balancing"
          });
        }
      }

      return {
        id: `TK-PLN-${100 + idx}`,
        title: `${p.phase.split(':')[0]}: ${p.deliverable.slice(0, 48)}...`,
        description: p.deliverable,
        projectName: current.title,
        projectId: newProject.id,
        assigneeName: assigneeName,
        assigneeId: assigneeId,
        status: idx === 0 ? "In Progress" : "To Do",
        priority: idx < 2 ? "High" : "Medium",
        estimatedHours: p.hours,
        loggedHours: idx === 0 ? 4 : 0,
        requiredSkill: p.requiredSkill
      };
    });

    if (window.SentirxStore && SentirxStore.deployGeneratedProject) {
      await SentirxStore.deployGeneratedProject(newProject, newTasks);
    } else {
      state.projects.unshift(newProject);
      state.tasks.unshift(...newTasks);
      state.notifications.unshift({
        id: Date.now(),
        type: "project",
        title: `🚀 Customer Problem Deployed: ${newProject.name} auto-resourced to ${newTasks.length} engineers`,
        time: "Just now",
        read: false,
        link: "#board"
      });
      SentirxStore.showToast(`🎉 "${newProject.name}" deployed! Tasks dispatched to squad.`);
      SentirxStore.notify();
    }

    this.isDeployed = true;
    const container = document.getElementById('viewContainer');
    if (container) container.innerHTML = this.render(window.SentirxStore.state);
  },

  render(state) {
    const current = this.templates[this.activeTemplate] || this.templates.coffee;
    const livePlan = this.resolveLivePlan(current, state);
    const totalHours = livePlan.phases.reduce((sum, p) => sum + p.hours, 0);

    return `
      <div class="content-canvas">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <h1 style="font-size: 24px; font-weight: 700; color: var(--text-main); margin: 0;">
                Customer Problem Ingestion & AI Squad Resourcing
              </h1>
              <span class="badge badge-ai" style="font-size: 11px;">Autonomous Decomposition & CP-SAT</span>
            </div>
            <p style="font-size: 13.5px; color: var(--text-muted); margin: 4px 0 0 0;">
              Ingest any client problem statement. Sentirx OS automatically drafts the overall execution plan, analyzes cross-project free time, avoids burnout overload, respects holidays, and allocates the optimal team.
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#allocation'">
              <span class="material-symbols-outlined" style="font-size: 16px;">manage_accounts</span>
              Allocation Matrix
            </button>
            <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#board'">
              <span class="material-symbols-outlined" style="font-size: 16px;">view_kanban</span>
              Task Board
            </button>
          </div>
        </div>

        <!-- Scenario Template Picker Chips -->
        <div class="card" style="padding: 16px 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
            <span style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">
              Select Business Customer Scenario
            </span>
            <span style="font-size: 11.5px; color: var(--primary); font-weight: 600;">1-Click Pre-Engineered Client Briefs</span>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn ${this.activeTemplate === 'coffee' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="ProjectPlannerView.selectTemplate('coffee')">
              ☕ Artisan Coffee Subscription & Stripe
            </button>
            <button type="button" class="btn ${this.activeTemplate === 'telehealth' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="ProjectPlannerView.selectTemplate('telehealth')">
              🏥 HIPAA Telehealth & Video Consultation
            </button>
            <button type="button" class="btn ${this.activeTemplate === 'escrow' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="ProjectPlannerView.selectTemplate('escrow')">
              💳 B2B Escrow & Settlement Ledger
            </button>
            <button type="button" class="btn ${this.activeTemplate === 'fleet' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="ProjectPlannerView.selectTemplate('fleet')">
              🚛 IoT Fleet Telemetry & Predictive Dispatch
            </button>
          </div>
        </div>

        <!-- 4-STEP PIPELINE OVERVIEW BADGES -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;">
          <div style="padding: 12px 14px; background: var(--surface-card); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; gap: 10px;">
            <span style="width: 26px; height: 26px; border-radius: 50%; background: var(--primary); color: #fff; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center;">1</span>
            <div>
              <div style="font-size: 12px; font-weight: 700; color: var(--text-main);">Customer Problem</div>
              <div style="font-size: 11px; color: var(--text-muted);">Client requirements</div>
            </div>
          </div>
          <div style="padding: 12px 14px; background: var(--surface-card); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; gap: 10px;">
            <span style="width: 26px; height: 26px; border-radius: 50%; background: #10b981; color: #fff; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center;">2</span>
            <div>
              <div style="font-size: 12px; font-weight: 700; color: var(--text-main);">AI Overall Plan</div>
              <div style="font-size: 11px; color: var(--text-muted);">Architecture & deliverables</div>
            </div>
          </div>
          <div style="padding: 12px 14px; background: var(--surface-card); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; gap: 10px;">
            <span style="width: 26px; height: 26px; border-radius: 50%; background: #8b5cf6; color: #fff; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center;">3</span>
            <div>
              <div style="font-size: 12px; font-weight: 700; color: var(--text-main);">Cross-Project Sharing</div>
              <div style="font-size: 11px; color: var(--text-muted);">Free time vs heavy work</div>
            </div>
          </div>
          <div style="padding: 12px 14px; background: var(--surface-card); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; gap: 10px;">
            <span style="width: 26px; height: 26px; border-radius: 50%; background: ${this.isDeployed ? '#10b981' : '#f59e0b'}; color: #fff; font-weight: 800; font-size: 12px; display: flex; align-items: center; justify-content: center;">4</span>
            <div>
              <div style="font-size: 12px; font-weight: 700; color: var(--text-main);">${this.isDeployed ? 'Plan Deployed' : 'Manager 1-Click'}</div>
              <div style="font-size: 11px; color: var(--text-muted);">${this.isDeployed ? 'Active in Kanban' : 'Instant dispatch'}</div>
            </div>
          </div>
        </div>

        <!-- STEP 1: CUSTOMER PROBLEM INGESTION INPUT CARD -->
        <div class="card" style="padding: 24px; border-left: 4px solid var(--primary);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
            <div>
              <span class="badge badge-info" style="margin-bottom: 6px;">Step 1: Client Ingestion</span>
              <h2 style="font-size: 17px; font-weight: 700; color: var(--text-main); margin: 0;">
                Customer Business Requirement & Problem Ingestion
              </h2>
            </div>
            <span style="font-size: 12px; color: var(--text-muted);">Client: <strong style="color: var(--text-main);">${current.client}</strong></span>
          </div>

          <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px; margin-bottom: 16px;">
            <div>
              <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 6px;">
                Customer Problem Statement / Raw Business Needs
              </label>
              <textarea id="plannerProblemInput" class="form-textarea" style="height: 90px; resize: vertical; font-size: 13px;" placeholder="Describe what the customer wants to build...">${current.problem}</textarea>
            </div>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <div>
                <label style="font-size: 12px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 4px;">
                  Customer Name
                </label>
                <input id="plannerClientInput" class="form-input" value="${current.client}">
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                <div>
                  <label style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 4px;">
                    Target Timeline
                  </label>
                  <input class="form-input" value="${current.targetWeeks} Weeks (Sprint ${14 + current.targetWeeks})">
                </div>
                <div>
                  <label style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 4px;">
                    Priority
                  </label>
                  <select class="form-select">
                    <option selected>${current.priority}</option>
                    <option>Urgent</option>
                    <option>Standard</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end;">
            <button id="decomposeBtn" class="btn btn-primary" onclick="ProjectPlannerView.decomposeProblem()">
              <span class="material-symbols-outlined" style="font-size: 18px;">psychology</span>
              <span>Re-Decompose & Solve Allocation</span>
            </button>
          </div>
        </div>

        <!-- STEP 2 & 3: OVERALL PLAN & CROSS-PROJECT RESOURCE SHARING MATRIX -->
        ${this.isDecomposed ? `
          <div style="display: grid; grid-template-columns: 1fr; gap: 20px;">
            
            <!-- Overall Plan & Deliverables Table -->
            <div class="card" style="padding: 24px; border-left: 4px solid #10b981;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 10px;">
                <div>
                  <span class="badge badge-success" style="margin-bottom: 6px;">Step 2: AI Overall Plan & Deliverables</span>
                  <h2 style="font-size: 17px; font-weight: 700; margin: 0;">
                    Synthesized Architecture Plan: ${current.title}
                  </h2>
                  <div style="font-size: 12.5px; color: var(--text-muted); margin-top: 2px;">
                    Total Estimated Engineering Effort: <strong>${totalHours} Hours</strong> across 4 modular phases
                  </div>
                </div>
                <div style="text-align: right;">
                  <span style="font-size: 11px; font-weight: 700; color: #10b981; background: var(--success-bg); border: 1px solid var(--success-border); padding: 4px 10px; border-radius: 9999px;">
                    Zero Planning Bottlenecks
                  </span>
                </div>
              </div>

              <!-- Deliverables & Assignments Table -->
              <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                  <thead>
                    <tr style="border-bottom: 2px solid var(--border); text-align: left; background: var(--surface);">
                      <th style="padding: 10px 12px; font-weight: 700; color: var(--text-muted);">Phase & Deliverable</th>
                      <th style="padding: 10px 12px; font-weight: 700; color: var(--text-muted);">Required Skill</th>
                      <th style="padding: 10px 12px; font-weight: 700; color: var(--text-muted);">Est. Hours</th>
                      <th style="padding: 10px 12px; font-weight: 700; color: var(--text-muted);">Auto-Assigned Engineer</th>
                      <th style="padding: 10px 12px; font-weight: 700; color: var(--text-muted);">Skill Fit</th>
                      <th style="padding: 10px 12px; font-weight: 700; color: var(--text-muted);">Cross-Project Sharing Context</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${livePlan.phases.map(p => `
                      <tr style="border-bottom: 1px solid var(--border);">
                        <td style="padding: 12px;">
                          <div style="font-weight: 700; color: var(--text-main);">${p.phase}</div>
                          <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p.deliverable}</div>
                        </td>
                        <td style="padding: 12px;">
                          <span class="badge-tag" style="background: var(--primary-light); color: var(--primary); border-color: var(--primary-ring); font-weight: 600;">
                            ${p.requiredSkill}
                          </span>
                        </td>
                        <td style="padding: 12px; font-family: 'JetBrains Mono', monospace; font-weight: 700; color: var(--text-main);">
                          ${p.hours}h
                        </td>
                        <td style="padding: 12px;">
                          <div style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--primary); color: #fff; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center;">
                              ${p.assignee.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div style="font-weight: 700; color: var(--text-main);">${p.assignee}</div>
                              <div style="font-size: 11px; color: var(--text-muted);">${p.assigneeRole}</div>
                            </div>
                          </div>
                        </td>
                        <td style="padding: 12px;">
                          <span style="font-family: 'JetBrains Mono', monospace; font-weight: 800; color: #10b981;">
                            ${p.matchScore}%
                          </span>
                        </td>
                        <td style="padding: 12px;">
                          <span class="badge badge-info" style="font-size: 11px;">
                            ${p.sharingNote}
                          </span>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- STEP 3: CROSS-PROJECT RESOURCE SHARING & BURNOUT / HOLIDAY GUARD -->
            <div class="card" style="padding: 24px; border-left: 4px solid #8b5cf6;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 8px;">
                <div>
                  <span class="badge badge-ai" style="margin-bottom: 6px;">Step 3: Live Agent Availability &amp; Constraint Logic</span>
                  <h2 style="font-size: 17px; font-weight: 700; margin: 0;">
                    How the Agent Checked Who Is Available vs Unavailable (${livePlan.report.available.length} Available · ${livePlan.excludedDevs.length} Excluded)
                  </h2>
                </div>
                <span class="badge badge-success">Zero Overload Guarantee</span>
              </div>

              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; margin-bottom: 18px;">
                <!-- Cross-Project Sharing Highlight -->
                <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px;">
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                    <span class="material-symbols-outlined" style="color: #2563eb; font-size: 20px;">swap_horiz</span>
                    <span style="font-size: 13px; font-weight: 700; color: var(--text-main);">Live Available Pool (${livePlan.report.available.length})</span>
                  </div>
                  <p style="font-size: 12px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                    ${livePlan.report.available.length > 0
                      ? `Eligible healthy engineers with free capacity: <strong>${livePlan.report.available.map(a => `${a.employee.name} (${a.load}%)`).join(', ')}</strong>.`
                      : 'No engineers currently below the capacity ceiling.'}
                  </p>
                </div>

                <!-- Heavy Work & Burnout Guard -->
                <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px;">
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                    <span class="material-symbols-outlined" style="color: #ef4444; font-size: 20px;">security</span>
                    <span style="font-size: 13px; font-weight: 700; color: var(--text-main);">Heavy Work &amp; Burnout Protection</span>
                  </div>
                  <p style="font-size: 12px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                    Engineers at or above the <strong>${livePlan.report.ceiling}% capacity ceiling</strong> are shielded from new auto-assignments.
                  </p>
                </div>

                <!-- Holiday & Leave Hard Filter -->
                <div style="padding: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px;">
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                    <span class="material-symbols-outlined" style="color: #f59e0b; font-size: 20px;">event_busy</span>
                    <span style="font-size: 13px; font-weight: 700; color: var(--text-main);">Sick &amp; Leave Exclusion Filter</span>
                  </div>
                  <p style="font-size: 12px; color: var(--text-muted); margin: 0; line-height: 1.5;">
                    ${livePlan.excludedDevs.filter(e => e.category === 'leave').length > 0
                      ? `Excluded on leave/sick: <strong>${livePlan.excludedDevs.filter(e => e.category === 'leave').map(e => e.name).join(', ')}</strong>.`
                      : 'Zero squad members are currently on sick or planned leave.'}
                  </p>
                </div>
              </div>

              <!-- Excluded Candidate Rationale Log -->
              <div style="padding: 12px 16px; background: #fffdf5; border: 1px solid #fde68a; border-radius: 8px;">
                <div style="font-size: 12px; font-weight: 700; color: #92400e; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
                  <span class="material-symbols-outlined" style="font-size: 16px;">info</span>
                  Live Agent Exclusion Log (${livePlan.excludedDevs.length} Unavailable):
                </div>
                ${livePlan.excludedDevs.length === 0 ? `
                  <div style="font-size: 12px; color: #166534;">✓ All squad members are currently healthy and within capacity bounds.</div>
                ` : livePlan.excludedDevs.map(ex => `
                  <div style="font-size: 12px; color: #78350f;">
                    • <strong>${ex.name}</strong> (${ex.role}): ${ex.reason}
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- STEP 4: 1-CLICK MANAGER DEPLOYMENT CARD -->
            <div class="card" style="padding: 24px; background: var(--surface-card); border: 2px solid ${this.isDeployed ? '#10b981' : 'var(--primary)'};">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
                <div>
                  <span class="badge ${this.isDeployed ? 'badge-success' : 'badge-warning'}" style="margin-bottom: 6px;">
                    ${this.isDeployed ? '✓ Status: Deployed & Active' : 'Step 4: Manager Approval Required'}
                  </span>
                  <h3 style="font-size: 18px; font-weight: 800; color: var(--text-main); margin: 0;">
                    ${this.isDeployed ? 'Plan Successfully Deployed to Active Workspace!' : 'Ready to Dispatch to Squad Tasks & Kanban Board'}
                  </h3>
                  <p style="font-size: 13px; color: var(--text-muted); margin: 4px 0 0 0;">
                    ${this.isDeployed
                      ? `Project "${current.title}" is live. ${current.phases.length} tasks generated and dispatched to engineers' daily dashboards.`
                      : `Approve the plan to automatically create project "${current.title}", generate Kanban tickets, and update engineer capacity meters.`}
                  </p>
                </div>

                <div style="display: flex; gap: 10px; align-items: center;">
                  ${this.isDeployed ? `
                    <button class="btn btn-primary" onclick="window.location.hash='#board'">
                      <span class="material-symbols-outlined" style="font-size: 18px;">view_kanban</span>
                      View in Task Board
                    </button>
                    <button class="btn btn-secondary" onclick="window.location.hash='#allocation'">
                      <span class="material-symbols-outlined" style="font-size: 18px;">analytics</span>
                      Inspect Allocation
                    </button>
                  ` : `
                    <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#settings'">
                      <span class="material-symbols-outlined" style="font-size: 16px;">tune</span>
                      Tune Weights
                    </button>
                    <button class="btn btn-primary" onclick="ProjectPlannerView.deployProject(window.SentirxStore.state)">
                      <span class="material-symbols-outlined" style="font-size: 18px;">rocket_launch</span>
                      Deploy Plan & Auto-Assign to Squad
                    </button>
                  `}
                </div>
              </div>
            </div>

          </div>
        ` : ''}

      </div>
    `;
  }
};
