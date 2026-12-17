(() => {
  const STORAGE_KEY = "seguridad_margarita_personal_activo_v1";

  const SECTION_META = {
    "personas-activas": {
      title: "Personas Activas",
      subtitle: "Despliegue en tiempo real • Nueva Esparta",
    },
    eventos: {
      title: "Eventos",
      subtitle: "Módulo pendiente",
    },
    empleados: {
      title: "Empleados",
      subtitle: "Módulo pendiente",
    },
    horarios: {
      title: "Horarios",
      subtitle: "Módulo pendiente",
    },
    nomina: {
      title: "Nómina",
      subtitle: "Módulo pendiente",
    },
    "gastos-operativos": {
      title: "Gastos Operativos",
      subtitle: "Módulo pendiente",
    },
    pedidos: {
      title: "Pedidos",
      subtitle: "Módulo pendiente",
    },
    "mapa-rondas-qr": {
      title: "Mapa y Rondas QR",
      subtitle: "Módulo pendiente",
    },
  };

  const STATUS_LABELS = {
    activo: "Activo",
    en_ronda: "En ronda",
    en_relevo: "En relevo / pausa",
  };

  // Elementos del DOM
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const openMenuBtn = document.getElementById("openMenuBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const navItems = document.querySelectorAll(".nav-item");

  const viewTitle = document.getElementById("viewTitle");
  const viewSubtitle = document.getElementById("viewSubtitle");
  const viewActive = document.getElementById("view-personas-activas");
  const viewPending = document.getElementById("view-pending");
  const pendingTitle = document.getElementById("pendingTitle");
  const backToActiveBtn = document.getElementById("backToActiveBtn");
  const btnOpenModal = document.getElementById("btnOpenModal");

  const countActive = document.getElementById("countActive");
  const countRound = document.getElementById("countRound");
  const countBreak = document.getElementById("countBreak");
  const totalBadge = document.getElementById("totalBadge");

  const emptyState = document.getElementById("emptyState");
  const tableWrapper = document.getElementById("tableWrapper");
  const personnelTableBody = document.getElementById("personnelTableBody");

  const assignModal = document.getElementById("assignModal");
  const assignForm = document.getElementById("assignForm");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const cancelModalBtn = document.getElementById("cancelModalBtn");
  const inputStartTime = document.getElementById("inputStartTime");

  // Estado inicial (inicia en 0 registros si no hay nada guardado)
  let personnel = loadPersonnel();

  function loadPersonnel() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function savePersonnel() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(personnel));
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function getCurrentTimeHHMM() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  }

  // Navegación
  function openSidebar() {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("open");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("open");
  }

  function switchSection(sectionKey) {
    const meta = SECTION_META[sectionKey];
    if (!meta) return;

    navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });

    viewTitle.textContent = meta.title;
    viewSubtitle.textContent = meta.subtitle;

    if (sectionKey === "personas-activas") {
      viewActive.classList.add("active");
      viewPending.classList.remove("active");
      btnOpenModal.classList.remove("hidden");
    } else {
      viewActive.classList.remove("active");
      viewPending.classList.add("active");
      pendingTitle.textContent = `${meta.title} — Módulo pendiente`;
      btnOpenModal.classList.add("hidden");
    }

    closeSidebar();
  }

  // Modal
  function openModal() {
    assignForm.reset();
    inputStartTime.value = getCurrentTimeHHMM();
    assignModal.classList.remove("hidden");
    document.getElementById("inputName").focus();
  }

  function closeModal() {
    assignModal.classList.add("hidden");
  }

  // Renderizado
  function render() {
    const activeCount = personnel.filter((p) => p.status === "activo").length;
    const roundCount = personnel.filter((p) => p.status === "en_ronda").length;
    const breakCount = personnel.filter((p) => p.status === "en_relevo").length;

    countActive.textContent = activeCount;
    countRound.textContent = roundCount;
    countBreak.textContent = breakCount;
    totalBadge.textContent =
      personnel.length === 1
        ? "1 registro"
        : `${personnel.length} registros`;

    if (personnel.length === 0) {
      emptyState.classList.remove("hidden");
      tableWrapper.classList.add("hidden");
      personnelTableBody.innerHTML = "";
      return;
    }

    emptyState.classList.add("hidden");
    tableWrapper.classList.remove("hidden");

    personnelTableBody.innerHTML = personnel
      .map(
        (person) => `
        <tr>
          <td class="person-name">${escapeHtml(person.name)}</td>
          <td>${escapeHtml(person.role)}</td>
          <td>${escapeHtml(person.event)}</td>
          <td>${escapeHtml(person.zone)}</td>
          <td>${escapeHtml(person.startTime)}</td>
          <td>
            <span class="status-badge status-${person.status}">
              ${STATUS_LABELS[person.status] || "Activo"}
            </span>
          </td>
          <td class="text-right">
            <div class="row-actions">
              <select
                class="action-select"
                data-action="change-status"
                data-id="${person.id}"
                aria-label="Cambiar estado de ${escapeHtml(person.name)}"
              >
                <option value="activo" ${person.status === "activo" ? "selected" : ""}>Activo</option>
                <option value="en_ronda" ${person.status === "en_ronda" ? "selected" : ""}>En ronda</option>
                <option value="en_relevo" ${person.status === "en_relevo" ? "selected" : ""}>En relevo / pausa</option>
              </select>
              <button
                type="button"
                class="btn-remove"
                data-action="remove"
                data-id="${person.id}"
              >
                Retirar
              </button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  // Eventos
  openMenuBtn.addEventListener("click", openSidebar);
  closeMenuBtn.addEventListener("click", closeSidebar);
  sidebarBackdrop.addEventListener("click", closeSidebar);

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  backToActiveBtn.addEventListener("click", () =>
    switchSection("personas-activas")
  );

  btnOpenModal.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);
  cancelModalBtn.addEventListener("click", closeModal);

  assignModal.addEventListener("click", (event) => {
    if (event.target === assignModal) closeModal();
  });

  assignForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newPerson = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: assignForm.name.value.trim(),
      role: assignForm.role.value.trim(),
      event: assignForm.event.value.trim(),
      zone: assignForm.zone.value.trim(),
      startTime: assignForm.startTime.value,
      status: assignForm.status.value,
    };

    if (!newPerson.name || !newPerson.role || !newPerson.event || !newPerson.zone) {
      return;
    }

    personnel.unshift(newPerson);
    savePersonnel();
    render();
    closeModal();
  });

  personnelTableBody.addEventListener("change", (event) => {
    const target = event.target;
    if (target.dataset.action !== "change-status") return;

    const id = target.dataset.id;
    const item = personnel.find((p) => p.id === id);
    if (!item) return;

    item.status = target.value;
    savePersonnel();
    render();
  });

  personnelTableBody.addEventListener("click", (event) => {
    const target = event.target;
    if (target.dataset.action !== "remove") return;

    const id = target.dataset.id;
    personnel = personnel.filter((p) => p.id !== id);
    savePersonnel();
    render();
  });

  // Render inicial
  render();
})();
