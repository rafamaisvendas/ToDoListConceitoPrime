const STORAGE_KEY = "conceitoPrimeSprint:v1";

const STATUSES = ["A Fazer", "Em Andamento", "Concluído", "Bloqueado"];
const CATEGORIES = [
  "Onboarding",
  "SLA e Reclamações",
  "CS (Customer Success)",
  "Franqueados e Time Comercial",
  "Produto e Processos",
];
const RESPONSIBLES = ["Rafael", "Leylane", "José", "Gabriel", "Dagoberto", "Fernanda", "Eduardo"];

const ROUTES = [
  { id: "dashboard", label: "Dashboard", icon: "📊", title: "Dashboard" },
  { id: "kanban", label: "Kanban", icon: "📋", title: "Kanban" },
  { id: "list", label: "Lista", icon: "📄", title: "Lista" },
  { id: "responsibles", label: "Responsáveis", icon: "👥", title: "Responsáveis" },
  { id: "stats", label: "Estatísticas", icon: "📈", title: "Estatísticas" },
  { id: "settings", label: "Configurações", icon: "⚙", title: "Configurações" },
];

const initialTasks = [
  {
    id: "task-001",
    title: "Conduzir onboard do cliente Acupuntura (Diego)",
    category: "Onboarding",
    responsibles: ["Leylane", "Rafael"],
    deadline: "02/07 10h00",
    status: "A Fazer",
    notes: "Rafael como ouvinte.",
  },
  {
    id: "task-002",
    title: "Conduzir onboard do cliente Pneuz (Roberta)",
    category: "Onboarding",
    responsibles: ["Leylane"],
    deadline: "02/07 15h30",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-003",
    title: "Página de conversão v1.0, setup Google Ads, setup Meta e criativos rodando (Pneuz)",
    category: "Onboarding",
    responsibles: ["Leylane", "Eduardo"],
    deadline: "Até 06/07",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-004",
    title: "Acesso à página, conta Google Ads e crédito configurados (Acupuntura)",
    category: "Onboarding",
    responsibles: ["Leylane"],
    deadline: "Até 10/07",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-005",
    title: "Gravar integralmente o atendimento aos dois clientes para virar material de Academy",
    category: "Onboarding",
    responsibles: ["Leylane"],
    deadline: "Contínuo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-006",
    title: "Alinhar contexto (pré-briefing) antes de cada onboard",
    category: "Onboarding",
    responsibles: ["José"],
    deadline: "Antes de cada reunião",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-007",
    title: "Levantar status de cada oficina reclamante e montar documento de SLA por conta",
    category: "SLA e Reclamações",
    responsibles: ["Dagoberto", "Fernanda", "Gabriel", "Leylane", "Rafael"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "Compilar: Leylane e Rafael.",
  },
  {
    id: "task-008",
    title: "Desenhar protocolo de SLA nível 1",
    category: "SLA e Reclamações",
    responsibles: ["Rafael", "Leylane"],
    deadline: "Definir até sexta (03/07)",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-009",
    title: "Responder ao Tiago (parceiro Medicar)",
    category: "SLA e Reclamações",
    responsibles: ["José"],
    deadline: "Após consolidação dos status",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-010",
    title: "Criar formulário + slide de pesquisa de satisfação pós-reunião",
    category: "CS (Customer Success)",
    responsibles: ["Leylane"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-011",
    title: "Definir cadência e formato de NPS trimestral",
    category: "CS (Customer Success)",
    responsibles: ["Rafael", "Leylane"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-012",
    title: "Padronizar grupos de WhatsApp",
    category: "CS (Customer Success)",
    responsibles: ["Leylane", "Rafael"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-013",
    title: "Estruturar comunidade/newsletter de clientes + campanha mensal de indicação",
    category: "CS (Customer Success)",
    responsibles: ["José", "Leylane"],
    deadline: "Próximo mês",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-014",
    title: "Montar roteiro de diagnóstico",
    category: "Franqueados e Time Comercial",
    responsibles: ["Rafael", "Leylane"],
    deadline: "Até sexta (03/07)",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-015",
    title: "Realizar diagnóstico com Fernanda",
    category: "Franqueados e Time Comercial",
    responsibles: ["Leylane", "Rafael"],
    deadline: "A agendar",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-016",
    title: "Realizar diagnóstico com Dagoberto",
    category: "Franqueados e Time Comercial",
    responsibles: ["Leylane", "Rafael"],
    deadline: "A agendar",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-017",
    title: "Reunião de diagnóstico inicial e alinhamento com Gabriel",
    category: "Franqueados e Time Comercial",
    responsibles: ["Rafael"],
    deadline: "Em andamento",
    status: "Em Andamento",
    notes: "",
  },
  {
    id: "task-018",
    title: "Envolver Eduardo no atendimento da conta Pneuz",
    category: "Franqueados e Time Comercial",
    responsibles: ["Leylane"],
    deadline: "A partir de julho",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-019",
    title: "Reunião com empresa parceira para testar venda de diagnóstico estratégico (TCV)",
    category: "Produto e Processos",
    responsibles: ["José", "Gabriel"],
    deadline: "03/07 09h00",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-020",
    title: "Definir ferramenta de gestão de tarefas para franqueadora",
    category: "Produto e Processos",
    responsibles: ["Rafael"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-021",
    title: "Compartilhar documentação de processos da V4 com Rafael e José",
    category: "Produto e Processos",
    responsibles: ["Leylane"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-022",
    title: "Criar e-mails corporativos e providenciar cartão administrativo",
    category: "Produto e Processos",
    responsibles: ["José", "Gabriel"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  },
  {
    id: "task-023",
    title: "Transformar a transcrição em ata e circular para leitura",
    category: "Produto e Processos",
    responsibles: ["José"],
    deadline: "Concluído",
    status: "Concluído",
    notes: "",
  },
];

const state = {
  tasks: loadTasks(),
  route: normalizeRoute(location.hash.replace("#", "")),
  filters: {
    query: "",
    category: "Todas",
    responsible: "Todos",
    status: "Todos",
    sort: "deadline",
  },
  selectedResponsible: "Rafael",
  editingId: null,
  draftIsNew: false,
  draggedTaskId: null,
  suppressClick: false,
  pointerDrag: null,
};

const elements = {
  nav: document.querySelector("#navList"),
  title: document.querySelector("#viewTitle"),
  main: document.querySelector("#mainContent"),
  modal: document.querySelector("#taskModal"),
  form: document.querySelector("#taskForm"),
  modalTitle: document.querySelector("#modalTitle"),
  titleInput: document.querySelector("#taskTitle"),
  categoryInput: document.querySelector("#taskCategory"),
  deadlineInput: document.querySelector("#taskDeadline"),
  statusInput: document.querySelector("#taskStatus"),
  responsiblesInput: document.querySelector("#taskResponsibles"),
  notesInput: document.querySelector("#taskNotes"),
  importInput: document.querySelector("#importInput"),
};

renderApp();

window.addEventListener("hashchange", () => {
  state.route = normalizeRoute(location.hash.replace("#", ""));
  renderApp();
  elements.main.focus({ preventScroll: true });
});

document.addEventListener("click", handleDocumentClick);
document.addEventListener("change", handleDocumentChange);
document.addEventListener("input", handleDocumentInput);
document.addEventListener("pointerdown", handlePointerDown);
document.addEventListener("pointermove", handlePointerMove);
document.addEventListener("pointerup", handlePointerUp);
document.addEventListener("pointercancel", cancelPointerDrag);
elements.form.addEventListener("submit", handleFormSubmit);
elements.importInput.addEventListener("change", handleImport);

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return cloneTasks(initialTasks);
    const parsed = JSON.parse(stored);
    const tasks = Array.isArray(parsed) ? parsed : parsed.tasks;
    return validateTasks(tasks) ? tasks : cloneTasks(initialTasks);
  } catch {
    return cloneTasks(initialTasks);
  }
}

function validateTasks(tasks) {
  return (
    Array.isArray(tasks) &&
    tasks.every((task) => {
      return (
        task &&
        typeof task.id === "string" &&
        typeof task.title === "string" &&
        CATEGORIES.includes(task.category) &&
        STATUSES.includes(task.status) &&
        Array.isArray(task.responsibles)
      );
    })
  );
}

function cloneTasks(tasks) {
  return tasks.map((task) => ({ ...task, responsibles: [...task.responsibles] }));
}

function saveTasks() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      updatedAt: new Date().toISOString(),
      tasks: state.tasks,
    })
  );
}

function normalizeRoute(route) {
  return ROUTES.some((item) => item.id === route) ? route : "dashboard";
}

function renderApp() {
  renderNav();
  const route = ROUTES.find((item) => item.id === state.route);
  elements.title.textContent = route.title;

  const renderers = {
    dashboard: renderDashboard,
    kanban: renderKanban,
    list: renderList,
    responsibles: renderResponsibles,
    stats: renderStats,
    settings: renderSettings,
  };

  elements.main.innerHTML = renderers[state.route]();
}

function renderNav() {
  elements.nav.innerHTML = ROUTES.map((item) => {
    const activeClass = item.id === state.route ? "is-active" : "";
    return `
      <a class="nav-item ${activeClass}" href="#${item.id}" data-route="${item.id}">
        <span class="nav-icon" aria-hidden="true">${item.icon}</span>
        <span>${item.label}</span>
      </a>
    `;
  }).join("");
}

function renderDashboard() {
  const metrics = getStatusMetrics();
  const completedPercent = getCompletionPercent();

  return `
    <section class="kpi-grid">
      ${renderKpiCard("Total de tarefas", state.tasks.length, "Sprint")}
      ${renderKpiCard("Em andamento", metrics["Em Andamento"], "Em execução")}
      ${renderKpiCard("Concluídas", metrics["Concluído"], `${completedPercent}% concluído`)}
      ${renderKpiCard("Bloqueadas", metrics.Bloqueado, "Atenção")}
      ${renderKpiCard("A Fazer", metrics["A Fazer"], "Backlog ativo")}
    </section>

    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-header">
          <h2>Distribuição por status</h2>
          <span class="panel-badge">${completedPercent}%</span>
        </div>
        ${renderBars(STATUSES, (status) => metrics[status], state.tasks.length)}
      </article>

      <article class="panel">
        <div class="panel-header">
          <h2>Distribuição por categoria</h2>
          <span class="panel-badge">${CATEGORIES.length} frentes</span>
        </div>
        ${renderBars(CATEGORIES, (category) => countByCategory(category), state.tasks.length)}
      </article>
    </section>
  `;
}

function renderKanban() {
  return `
    <section class="kanban-board" aria-label="Quadro Kanban">
      ${STATUSES.map((status) => {
        const tasks = state.tasks.filter((task) => task.status === status);
        return `
          <article class="kanban-column" data-drop-status="${status}">
            <header class="column-header">
              <h2>${escapeHtml(status)}</h2>
              <span>${tasks.length}</span>
            </header>
            <div class="column-dropzone" data-drop-status="${status}">
              ${tasks.length ? tasks.map(renderTaskCard).join("") : `<div class="empty-state">Sem tarefas</div>`}
            </div>
          </article>
        `;
      }).join("")}
    </section>
  `;
}

function renderList() {
  const tasks = getFilteredTasks();

  return `
    <section class="panel">
      <div class="filters">
        <label class="field compact">
          <span>Pesquisar</span>
          <input type="search" value="${escapeAttribute(state.filters.query)}" data-filter="query">
        </label>
        ${renderSelectFilter("Categoria", "category", ["Todas", ...CATEGORIES], state.filters.category)}
        ${renderSelectFilter("Responsável", "responsible", ["Todos", ...RESPONSIBLES], state.filters.responsible)}
        ${renderSelectFilter("Status", "status", ["Todos", ...STATUSES], state.filters.status)}
        ${renderSelectFilter("Ordenar", "sort", [
          ["deadline", "Prazo"],
          ["category", "Categoria"],
          ["status", "Status"],
          ["responsible", "Responsável"],
        ], state.filters.sort)}
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ação</th>
              <th>Categoria</th>
              <th>Responsável</th>
              <th>Prazo</th>
              <th>Status</th>
              <th>Observações</th>
            </tr>
          </thead>
          <tbody>
            ${tasks.map(renderTableRow).join("") || `<tr><td colspan="6" class="table-empty">Nenhuma tarefa encontrada.</td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderResponsibles() {
  const selected = state.selectedResponsible;
  const tasks = state.tasks.filter((task) => task.responsibles.includes(selected));
  const metrics = getStatusMetrics(tasks);

  return `
    <section class="people-layout">
      <div class="people-grid">
        ${RESPONSIBLES.map((name) => {
          const personTasks = state.tasks.filter((task) => task.responsibles.includes(name));
          const activeClass = name === selected ? "is-selected" : "";
          return `
            <button class="person-card ${activeClass}" type="button" data-responsible="${escapeAttribute(name)}">
              <span class="avatar">${getInitials(name)}</span>
              <strong>${escapeHtml(name)}</strong>
              <small>${personTasks.length} tarefas</small>
            </button>
          `;
        }).join("")}
      </div>

      <article class="panel person-detail">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Responsável</p>
            <h2>${escapeHtml(selected)}</h2>
          </div>
          <span class="panel-badge">${tasks.length} tarefas</span>
        </div>

        <div class="mini-kpis">
          ${renderMiniKpi("Total", tasks.length)}
          ${renderMiniKpi("Em andamento", metrics["Em Andamento"])}
          ${renderMiniKpi("Concluídas", metrics["Concluído"])}
          ${renderMiniKpi("Bloqueadas", metrics.Bloqueado)}
        </div>

        <div class="task-list">
          ${tasks.map(renderCompactTask).join("") || `<div class="empty-state">Sem tarefas para este responsável.</div>`}
        </div>
      </article>
    </section>
  `;
}

function renderStats() {
  const completedPercent = getCompletionPercent();
  const metrics = getStatusMetrics();

  return `
    <section class="kpi-grid stats-kpis">
      ${renderKpiCard("Percentual concluído", `${completedPercent}%`, "Tarefas concluídas")}
      ${renderKpiCard("Percentual de execução", `${getExecutionPercent()}%`, "Concluídas + em andamento")}
      ${renderKpiCard("Bloqueio", `${getPercentage(metrics.Bloqueado, state.tasks.length)}%`, "Tarefas bloqueadas")}
      ${renderKpiCard("Frentes ativas", CATEGORIES.length, "Categorias")}
    </section>

    <section class="panel progress-panel">
      <div class="panel-header">
        <h2>Barra de progresso da sprint</h2>
        <span class="panel-badge">${completedPercent}%</span>
      </div>
      <div class="progress-track" aria-label="Progresso da sprint">
        <span style="width: ${completedPercent}%"></span>
      </div>
    </section>

    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-header">
          <h2>Quantidade por categoria</h2>
        </div>
        ${renderBars(CATEGORIES, (category) => countByCategory(category), state.tasks.length)}
      </article>
      <article class="panel">
        <div class="panel-header">
          <h2>Quantidade por responsável</h2>
        </div>
        ${renderBars(RESPONSIBLES, (name) => state.tasks.filter((task) => task.responsibles.includes(name)).length, state.tasks.length)}
      </article>
    </section>
  `;
}

function renderSettings() {
  const lastSaved = localStorage.getItem(STORAGE_KEY) ? "Dados locais ativos" : "Dados iniciais";

  return `
    <section class="settings-grid">
      <article class="panel settings-card">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Base</p>
            <h2>${lastSaved}</h2>
          </div>
          <span class="panel-badge">${state.tasks.length} tarefas</span>
        </div>
        <div class="settings-actions">
          <button class="button primary" type="button" data-action="export-json">Exportar JSON</button>
          <button class="button secondary" type="button" data-action="import-json">Importar JSON</button>
          <button class="button secondary" type="button" data-action="export-csv">Exportar CSV</button>
          <button class="button danger" type="button" data-action="reset-data">Resetar dados</button>
        </div>
      </article>
    </section>
  `;
}

function renderKpiCard(label, value, meta) {
  return `
    <article class="kpi-card">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(String(value))}</strong>
      <small>${escapeHtml(meta)}</small>
    </article>
  `;
}

function renderMiniKpi(label, value) {
  return `
    <div class="mini-kpi">
      <strong>${escapeHtml(String(value))}</strong>
      <span>${escapeHtml(label)}</span>
    </div>
  `;
}

function renderBars(items, getValue, total) {
  const max = Math.max(1, ...items.map((item) => getValue(item)));
  return `
    <div class="bar-list">
      ${items.map((item) => {
        const value = getValue(item);
        const width = Math.max(4, Math.round((value / max) * 100));
        const percentage = getPercentage(value, total);
        return `
          <div class="bar-row">
            <div class="bar-label">
              <span>${escapeHtml(item)}</span>
              <strong>${value} · ${percentage}%</strong>
            </div>
            <div class="bar-track"><span style="width: ${width}%"></span></div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderTaskCard(task) {
  return `
    <button
      class="task-card"
      type="button"
      draggable="true"
      data-task-id="${escapeAttribute(task.id)}"
      aria-label="Abrir tarefa ${escapeAttribute(task.title)}"
    >
      <span class="status-pill ${statusClass(task.status)}">${escapeHtml(task.status)}</span>
      <strong>${escapeHtml(task.title)}</strong>
      <span>${escapeHtml(task.category)}</span>
      <small>${escapeHtml(task.responsibles.join(", "))}</small>
      <small>Prazo: ${escapeHtml(task.deadline)}</small>
    </button>
  `;
}

function renderCompactTask(task) {
  return `
    <button class="compact-task" type="button" data-task-id="${escapeAttribute(task.id)}">
      <span class="status-pill ${statusClass(task.status)}">${escapeHtml(task.status)}</span>
      <strong>${escapeHtml(task.title)}</strong>
      <small>${escapeHtml(task.category)} · ${escapeHtml(task.deadline)}</small>
    </button>
  `;
}

function renderTableRow(task) {
  return `
    <tr data-task-id="${escapeAttribute(task.id)}" tabindex="0">
      <td><strong>${escapeHtml(task.title)}</strong></td>
      <td>${escapeHtml(task.category)}</td>
      <td>${escapeHtml(task.responsibles.join(", "))}</td>
      <td>${escapeHtml(task.deadline)}</td>
      <td><span class="status-pill ${statusClass(task.status)}">${escapeHtml(task.status)}</span></td>
      <td>${escapeHtml(task.notes || "—")}</td>
    </tr>
  `;
}

function renderSelectFilter(label, name, options, value) {
  return `
    <label class="field compact">
      <span>${escapeHtml(label)}</span>
      <select data-filter="${escapeAttribute(name)}">
        ${options.map((option) => {
          const optionValue = Array.isArray(option) ? option[0] : option;
          const optionLabel = Array.isArray(option) ? option[1] : option;
          const selected = optionValue === value ? "selected" : "";
          return `<option value="${escapeAttribute(optionValue)}" ${selected}>${escapeHtml(optionLabel)}</option>`;
        }).join("")}
      </select>
    </label>
  `;
}

function populateModalOptions() {
  elements.categoryInput.innerHTML = CATEGORIES.map((category) => {
    return `<option value="${escapeAttribute(category)}">${escapeHtml(category)}</option>`;
  }).join("");

  elements.statusInput.innerHTML = STATUSES.map((status) => {
    return `<option value="${escapeAttribute(status)}">${escapeHtml(status)}</option>`;
  }).join("");

  elements.responsiblesInput.innerHTML = RESPONSIBLES.map((name) => {
    return `
      <label class="checkbox-card">
        <input type="checkbox" value="${escapeAttribute(name)}">
        <span>${escapeHtml(name)}</span>
      </label>
    `;
  }).join("");
}

function openTaskModal(taskId, isNew = false) {
  populateModalOptions();
  const task = taskId ? state.tasks.find((item) => item.id === taskId) : createBlankTask();
  if (!task) return;

  state.editingId = task.id;
  state.draftIsNew = isNew;
  elements.modalTitle.textContent = isNew ? "Nova tarefa" : "Editar tarefa";
  elements.titleInput.value = task.title;
  elements.categoryInput.value = task.category;
  elements.deadlineInput.value = task.deadline;
  elements.statusInput.value = task.status;
  elements.notesInput.value = task.notes || "";
  elements.responsiblesInput.querySelectorAll("input").forEach((input) => {
    input.checked = task.responsibles.includes(input.value);
  });

  elements.modal.hidden = false;
  document.body.classList.add("is-modal-open");
  elements.titleInput.focus();
}

function closeTaskModal() {
  state.editingId = null;
  state.draftIsNew = false;
  elements.modal.hidden = true;
  document.body.classList.remove("is-modal-open");
}

function createBlankTask() {
  return {
    id: createId(),
    title: "",
    category: CATEGORIES[0],
    responsibles: ["Rafael"],
    deadline: "Curto prazo",
    status: "A Fazer",
    notes: "",
  };
}

function handleDocumentClick(event) {
  if (state.suppressClick) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget) {
    const action = actionTarget.dataset.action;
    if (action === "new-task") openTaskModal(null, true);
    if (action === "close-modal") closeTaskModal();
    if (action === "delete-task") deleteCurrentTask();
    if (action === "duplicate-task") duplicateCurrentTask();
    if (action === "export-json") exportJson();
    if (action === "import-json") elements.importInput.click();
    if (action === "reset-data") resetData();
    if (action === "export-csv") exportCsv();
    return;
  }

  const taskTarget = event.target.closest("[data-task-id]");
  if (taskTarget && !event.target.closest(".task-card[draggable='true'].is-dragging")) {
    openTaskModal(taskTarget.dataset.taskId);
    return;
  }

  const responsibleTarget = event.target.closest("[data-responsible]");
  if (responsibleTarget) {
    state.selectedResponsible = responsibleTarget.dataset.responsible;
    renderApp();
  }
}

function handlePointerDown(event) {
  const card = event.target.closest(".task-card");
  if (!card || event.button > 0) return;

  state.pointerDrag = {
    taskId: card.dataset.taskId,
    card,
    startX: event.clientX,
    startY: event.clientY,
    active: false,
    dropzone: null,
  };
}

function handlePointerMove(event) {
  const drag = state.pointerDrag;
  if (!drag) return;

  const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
  if (!drag.active && distance < 8) return;

  drag.active = true;
  drag.card.classList.add("is-dragging");
  const dropzone = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-drop-status]");
  if (dropzone !== drag.dropzone) {
    drag.dropzone?.classList.remove("is-over");
    drag.dropzone = dropzone;
    drag.dropzone?.classList.add("is-over");
  }
  event.preventDefault();
}

function handlePointerUp(event) {
  const drag = state.pointerDrag;
  if (!drag) return;

  if (drag.active) {
    const dropzone = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-drop-status]");
    const task = state.tasks.find((item) => item.id === drag.taskId);
    const status = dropzone?.dataset.dropStatus;
    if (task && STATUSES.includes(status)) {
      task.status = status;
      saveTasks();
      renderApp();
    }
    state.suppressClick = true;
    window.setTimeout(() => {
      state.suppressClick = false;
    }, 0);
    event.preventDefault();
  }

  cancelPointerDrag();
}

function cancelPointerDrag() {
  state.pointerDrag?.card.classList.remove("is-dragging");
  state.pointerDrag?.dropzone?.classList.remove("is-over");
  state.pointerDrag = null;
}

function handleDocumentChange(event) {
  const filter = event.target.dataset.filter;
  if (filter) {
    state.filters[filter] = event.target.value;
    renderApp();
  }
}

function handleDocumentInput(event) {
  const filter = event.target.dataset.filter;
  if (filter) {
    state.filters[filter] = event.target.value;
    renderApp();
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const selectedResponsibles = Array.from(elements.responsiblesInput.querySelectorAll("input:checked")).map(
    (input) => input.value
  );

  if (!selectedResponsibles.length) {
    elements.responsiblesInput.closest(".field").classList.add("has-error");
    return;
  }

  const task = {
    id: state.editingId || createId(),
    title: elements.titleInput.value.trim(),
    category: elements.categoryInput.value,
    responsibles: selectedResponsibles,
    deadline: elements.deadlineInput.value.trim(),
    status: elements.statusInput.value,
    notes: elements.notesInput.value.trim(),
  };

  if (state.draftIsNew) {
    state.tasks.push(task);
  } else {
    const index = state.tasks.findIndex((item) => item.id === task.id);
    if (index >= 0) state.tasks.splice(index, 1, task);
  }

  saveTasks();
  closeTaskModal();
  renderApp();
}

document.addEventListener("dragstart", (event) => {
  const card = event.target.closest(".task-card");
  if (!card) return;
  state.draggedTaskId = card.dataset.taskId;
  card.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", state.draggedTaskId);
});

document.addEventListener("dragend", (event) => {
  const card = event.target.closest(".task-card");
  if (card) card.classList.remove("is-dragging");
  state.draggedTaskId = null;
  document.querySelectorAll(".column-dropzone.is-over").forEach((zone) => zone.classList.remove("is-over"));
});

document.addEventListener("dragover", (event) => {
  const dropzone = event.target.closest("[data-drop-status]");
  if (!dropzone) return;
  event.preventDefault();
  dropzone.classList.add("is-over");
});

document.addEventListener("dragleave", (event) => {
  const dropzone = event.target.closest(".column-dropzone");
  if (!dropzone || dropzone.contains(event.relatedTarget)) return;
  dropzone.classList.remove("is-over");
});

document.addEventListener("drop", (event) => {
  const dropzone = event.target.closest("[data-drop-status]");
  if (!dropzone) return;
  event.preventDefault();

  const taskId = event.dataTransfer.getData("text/plain") || state.draggedTaskId;
  const status = dropzone.dataset.dropStatus;
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || !STATUSES.includes(status)) return;

  task.status = status;
  saveTasks();
  renderApp();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.modal.hidden) closeTaskModal();

  const row = event.target.closest("tr[data-task-id]");
  if (row && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openTaskModal(row.dataset.taskId);
  }
});

function deleteCurrentTask() {
  if (state.draftIsNew) {
    closeTaskModal();
    return;
  }

  const task = state.tasks.find((item) => item.id === state.editingId);
  if (!task) return;
  if (!confirm(`Excluir "${task.title}"?`)) return;

  state.tasks = state.tasks.filter((item) => item.id !== state.editingId);
  saveTasks();
  closeTaskModal();
  renderApp();
}

function duplicateCurrentTask() {
  const source = state.draftIsNew
    ? collectTaskFromForm()
    : state.tasks.find((item) => item.id === state.editingId);
  if (!source) return;

  const duplicate = {
    ...source,
    id: createId(),
    title: `${source.title} (cópia)`,
    responsibles: [...source.responsibles],
  };

  state.tasks.push(duplicate);
  saveTasks();
  closeTaskModal();
  renderApp();
  openTaskModal(duplicate.id);
}

function collectTaskFromForm() {
  return {
    id: createId(),
    title: elements.titleInput.value.trim() || "Nova tarefa",
    category: elements.categoryInput.value,
    responsibles: Array.from(elements.responsiblesInput.querySelectorAll("input:checked")).map((input) => input.value),
    deadline: elements.deadlineInput.value.trim() || "Curto prazo",
    status: elements.statusInput.value,
    notes: elements.notesInput.value.trim(),
  };
}

function exportJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    app: "Gerenciador Estratégico de Sprint | Conceito Prime",
    tasks: state.tasks,
  };
  downloadFile("conceito-prime-sprint.json", JSON.stringify(payload, null, 2), "application/json");
}

function handleImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      const importedTasks = Array.isArray(parsed) ? parsed : parsed.tasks;
      if (!validateTasks(importedTasks)) throw new Error("JSON inválido");
      state.tasks = cloneTasks(importedTasks);
      saveTasks();
      renderApp();
    } catch {
      alert("Não foi possível importar o JSON. Verifique a estrutura do arquivo.");
    } finally {
      elements.importInput.value = "";
    }
  };
  reader.readAsText(file);
}

function resetData() {
  if (!confirm("Resetar todos os dados para as 23 tarefas iniciais?")) return;
  state.tasks = cloneTasks(initialTasks);
  saveTasks();
  renderApp();
}

function exportCsv() {
  const header = ["Ação", "Categoria", "Responsáveis", "Prazo", "Status", "Observações"];
  const rows = state.tasks.map((task) => [
    task.title,
    task.category,
    task.responsibles.join("; "),
    task.deadline,
    task.status,
    task.notes || "",
  ]);
  const csv = [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
  downloadFile("conceito-prime-sprint.csv", csv, "text/csv;charset=utf-8");
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function getStatusMetrics(tasks = state.tasks) {
  return STATUSES.reduce((acc, status) => {
    acc[status] = tasks.filter((task) => task.status === status).length;
    return acc;
  }, {});
}

function countByCategory(category) {
  return state.tasks.filter((task) => task.category === category).length;
}

function getCompletionPercent() {
  return getPercentage(state.tasks.filter((task) => task.status === "Concluído").length, state.tasks.length);
}

function getExecutionPercent() {
  const count = state.tasks.filter((task) => ["Concluído", "Em Andamento"].includes(task.status)).length;
  return getPercentage(count, state.tasks.length);
}

function getPercentage(value, total) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

function getFilteredTasks() {
  const query = state.filters.query.trim().toLocaleLowerCase("pt-BR");

  return [...state.tasks]
    .filter((task) => {
      const queryMatch = !query || [
        task.title,
        task.category,
        task.deadline,
        task.status,
        task.notes,
        task.responsibles.join(" "),
      ].join(" ").toLocaleLowerCase("pt-BR").includes(query);
      const categoryMatch = state.filters.category === "Todas" || task.category === state.filters.category;
      const responsibleMatch =
        state.filters.responsible === "Todos" || task.responsibles.includes(state.filters.responsible);
      const statusMatch = state.filters.status === "Todos" || task.status === state.filters.status;
      return queryMatch && categoryMatch && responsibleMatch && statusMatch;
    })
    .sort((a, b) => compareTasks(a, b, state.filters.sort));
}

function compareTasks(a, b, sortKey) {
  if (sortKey === "deadline") return getDeadlineWeight(a.deadline) - getDeadlineWeight(b.deadline);
  if (sortKey === "category") return a.category.localeCompare(b.category, "pt-BR");
  if (sortKey === "status") return STATUSES.indexOf(a.status) - STATUSES.indexOf(b.status);
  if (sortKey === "responsible") return a.responsibles.join(",").localeCompare(b.responsibles.join(","), "pt-BR");
  return a.title.localeCompare(b.title, "pt-BR");
}

function getDeadlineWeight(deadline) {
  const normalized = deadline.toLocaleLowerCase("pt-BR");
  if (normalized.includes("concluído")) return 9000;
  if (normalized.includes("em andamento")) return 8000;
  if (normalized.includes("contínuo")) return 7000;
  if (normalized.includes("a agendar")) return 6000;
  if (normalized.includes("próximo")) return 5000;
  if (normalized.includes("curto")) return 4000;

  const dateMatch = deadline.match(/(\d{2})\/(\d{2})(?:\s*(\d{1,2})h?(\d{2})?)?/);
  if (!dateMatch) return 4500;
  const [, day, month, hour = "0", minute = "0"] = dateMatch;
  return Number(month) * 100000 + Number(day) * 1000 + Number(hour) * 60 + Number(minute);
}

function createId() {
  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function statusClass(status) {
  return `status-${status.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-")}`;
}

function csvEscape(value) {
  const text = String(value).replaceAll('"', '""');
  return `"${text}"`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
