(() => {
  const STORAGE_KEY = "seguridad_margarita_personal_activo_v1";

  const SECTION_META = {
    "personas-activas": {
      title: "Personas Activas",
      subtitle: "Despliegue en tiempo real • Margarita, Venezuela",
      badge: "",
      description: "",
    },
    eventos: {
      title: "Eventos",
      subtitle: "Gestión comercial y operativa de eventos",
      badge: "Módulo pendiente",
      description:
        "Esta sección está reservada en la arquitectura del sistema para la próxima etapa.",
    },
    empleados: {
      title: "Empleados",
      subtitle: "Directorio y fichas de personal",
      badge: "Módulo pendiente",
      description:
        "Esta sección está reservada en la arquitectura del sistema para la próxima etapa.",
    },
    horarios: {
      title: "Horarios",
      subtitle: "Programación de turnos y coberturas",
      badge: "Módulo pendiente",
      description:
        "Esta sección está reservada en la arquitectura del sistema para la próxima etapa.",
    },
    nomina: {
      title: "Nómina",
      subtitle: "Liquidación y control de pagos",
      badge: "Módulo pendiente",
      description:
        "Esta sección está reservada en la arquitectura del sistema para la próxima etapa.",
    },
    "gastos-operativos": {
      title: "Gastos Operativos",
      subtitle: "Registro de insumos y logística",
      badge: "Módulo pendiente",
      description:
        "Esta sección está reservada en la arquitectura del sistema para la próxima etapa.",
    },
    pedidos: {
      title: "Pedidos",
      subtitle: "Requerimientos y dotación",
      badge: "Módulo pendiente",
      description:
        "Esta sección está reservada en la arquitectura del sistema para la próxima etapa.",
    },
    "mapa-rondas-qr": {
      title: "Mapa y Rondas QR",
      subtitle: "Control de puntos y recorridos",
      badge: "Próximamente",
      description:
        "Próximamente: control de puntos de ronda y verificación mediante códigos QR en Margarita.",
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
  const pendingBadge = document.getElementById("pendingBadge");
  const pendingTitle = document.getElementById("pendingTitle");
  const pendingDescription = document.getElementById("pendingDescription");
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

  // Estado inicial (0 registros sin datos de prueba)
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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(personnel));
    } catch {
      // Ignora errores de cuota en almacenamiento local
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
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
    if (!sidebar || !sidebarBackdrop) return;
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("open");
  }

  function closeSidebar() {
    if (!sidebar || !sidebarBackdrop) return;
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("open");
  }

  function switchSection(sectionKey) {
    const meta = SECTION_META[sectionKey];
    if (!meta) return;

    navItems.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });

    if (viewTitle) viewTitle.textContent = meta.title;
    if (viewSubtitle) viewSubtitle.textContent = meta.subtitle;

    const isActiveSection = sectionKey === "personas-activas";

    if (viewActive) viewActive.classList.toggle("active", isActiveSection);
    if (viewPending) viewPending.classList.toggle("active", !isActiveSection);
    if (btnOpenModal) btnOpenModal.classList.toggle("hidden", !isActiveSection);

    if (!isActiveSection) {
      if (pendingBadge) pendingBadge.textContent = meta.badge || "Módulo pendiente";
      if (pendingTitle) pendingTitle.textContent = meta.title;
      if (pendingDescription) {
        pendingDescription.textContent =
          meta.description ||
          "Esta sección estará disponible en una próxima etapa de desarrollo.";
      }
    }

    closeSidebar();
  }

  // Modal de asignación
  function openModal() {
    if (!assignModal || !assignForm) return;
    assignForm.reset();
    if (inputStartTime) {
      inputStartTime.value = getCurrentTimeHHMM();
    }
    assignModal.classList.remove("hidden");
    const nameInput = document.getElementById("inputName");
    if (nameInput) nameInput.focus();
  }

  function closeModal() {
    if (!assignModal) return;
    assignModal.classList.add("hidden");
  }

  // Renderizado de Personas Activas
  function render() {
    const activeCount = personnel.filter((p) => p.status === "activo").length;
    const roundCount = personnel.filter((p) => p.status === "en_ronda").length;
    const breakCount = personnel.filter((p) => p.status === "en_relevo").length;

    if (countActive) countActive.textContent = String(activeCount);
    if (countRound) countRound.textContent = String(roundCount);
    if (countBreak) countBreak.textContent = String(breakCount);
    if (totalBadge) {
      totalBadge.textContent =
        personnel.length === 1 ? "1 registro" : `${personnel.length} registros`;
    }

    if (personnel.length === 0) {
      if (emptyState) emptyState.classList.remove("hidden");
      if (tableWrapper) tableWrapper.classList.add("hidden");
      if (personnelTableBody) personnelTableBody.innerHTML = "";
      return;
    }

    if (emptyState) emptyState.classList.add("hidden");
    if (tableWrapper) tableWrapper.classList.remove("hidden");

    if (personnelTableBody) {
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
              <span class="status-badge status-${escapeHtml(person.status)}">
                ${escapeHtml(STATUS_LABELS[person.status] || "Activo")}
              </span>
            </td>
            <td class="text-right">
              <div class="row-actions">
                <select
                  class="action-select"
                  data-action="change-status"
                  data-id="${escapeHtml(person.id)}"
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
                  data-id="${escapeHtml(person.id)}"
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
  }

  // Listeners de navegación
  if (openMenuBtn) openMenuBtn.addEventListener("click", openSidebar);
  if (closeMenuBtn) closeMenuBtn.addEventListener("click", closeSidebar);
  if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeSidebar);

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.section;
      switchSection(section);
    });
  });

  if (backToActiveBtn) {
    backToActiveBtn.addEventListener("click", () =>
      switchSection("personas-activas")
    );
  }

  // Listeners del modal
  if (btnOpenModal) btnOpenModal.addEventListener("click", openModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener("click", closeModal);

  if (assignModal) {
    assignModal.addEventListener("click", (event) => {
      if (event.target === assignModal) {
        closeModal();
      }
    });
  }

  if (assignForm) {
    assignForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const newPerson = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: String(assignForm.name.value || "").trim(),
        role: String(assignForm.role.value || "").trim(),
        event: String(assignForm.event.value || "").trim(),
        zone: String(assignForm.zone.value || "").trim(),
        startTime: String(assignForm.startTime.value || "").trim(),
        status: String(assignForm.status.value || "activo"),
      };

      if (
        !newPerson.name ||
        !newPerson.role ||
        !newPerson.event ||
        !newPerson.zone
      ) {
        return;
      }

      personnel.unshift(newPerson);
      savePersonnel();
      render();
      closeModal();
    });
  }

  // Listeners de acciones rápidas en la tabla
  if (personnelTableBody) {
    personnelTableBody.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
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
      if (!(target instanceof HTMLElement)) return;
      const btn = target.closest("[data-action='remove']");
      if (!btn) return;

      const id = btn.dataset.id;
      personnel = personnel.filter((p) => p.id !== id);
      savePersonnel();
      render();
    });
  }

  // Render inicial
  render();
})();
