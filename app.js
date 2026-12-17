(() => {
  const STORAGE_KEY = "seguridad_margarita_personal_activo_v1";
  const EVENTS_STORAGE_KEY = "seguridad_margarita_eventos_v1";
  const COMPANY_STORAGE_KEY = "seguridad_margarita_empresa_v1";

  const SECTION_META = {
    "personas-activas": {
      title: "Personas Activas",
      subtitle: "Despliegue en tiempo real • Nueva Esparta",
    },
    eventos: {
      title: "Eventos",
      subtitle: "Gestión comercial y presupuestos • Nueva Esparta",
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

  const DEFAULT_POLICIES = [
    "• Personal uniformado y capacitado para control de accesos, perímetros y atención preventiva.",
    "• Coordinación previa con la organización del evento para definir zonas críticas y relevos.",
    "• La reserva efectiva del servicio queda sujeta a confirmación formal y condiciones acordadas.",
  ].join("\n");

  // Elementos del DOM — Navegación y cabecera
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");
  const openMenuBtn = document.getElementById("openMenuBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const navItems = document.querySelectorAll(".nav-item");

  const viewTitle = document.getElementById("viewTitle");
  const viewSubtitle = document.getElementById("viewSubtitle");
  const viewActive = document.getElementById("view-personas-activas");
  const viewEventos = document.getElementById("view-eventos");
  const viewPending = document.getElementById("view-pending");
  const pendingTitle = document.getElementById("pendingTitle");
  const backToActiveBtn = document.getElementById("backToActiveBtn");
  const btnOpenModal = document.getElementById("btnOpenModal");
  const btnOpenEventModal = document.getElementById("btnOpenEventModal");

  // Elementos del DOM — Personas Activas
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

  // Elementos del DOM — Eventos
  const countPendingEvents = document.getElementById("countPendingEvents");
  const countConfirmedEvents = document.getElementById("countConfirmedEvents");
  const countCompletedEvents = document.getElementById("countCompletedEvents");
  const tabCountPending = document.getElementById("tabCountPending");
  const tabCountConfirmed = document.getElementById("tabCountConfirmed");
  const tabCountCompleted = document.getElementById("tabCountCompleted");
  const stageTabs = document.querySelectorAll(".stage-tab");
  const eventsEmptyState = document.getElementById("eventsEmptyState");
  const eventsGrid = document.getElementById("eventsGrid");

  const eventModal = document.getElementById("eventModal");
  const eventModalTitle = document.getElementById("eventModalTitle");
  const eventForm = document.getElementById("eventForm");
  const closeEventModalBtn = document.getElementById("closeEventModalBtn");
  const cancelEventModalBtn = document.getElementById("cancelEventModalBtn");
  const postSaveQuoteBanner = document.getElementById("postSaveQuoteBanner");
  const btnCreateQuoteFromModal = document.getElementById("btnCreateQuoteFromModal");

  // Elementos del DOM — Presupuesto PNG
  const quoteModal = document.getElementById("quoteModal");
  const quoteEventSummary = document.getElementById("quoteEventSummary");
  const closeQuoteModalBtn = document.getElementById("closeQuoteModalBtn");
  const quoteCompanyName = document.getElementById("quoteCompanyName");
  const quoteLogoInput = document.getElementById("quoteLogoInput");
  const btnUseEmblem = document.getElementById("btnUseEmblem");
  const btnAddQuoteItem = document.getElementById("btnAddQuoteItem");
  const quoteItemsList = document.getElementById("quoteItemsList");
  const quotePolicies = document.getElementById("quotePolicies");
  const quoteItemCount = document.getElementById("quoteItemCount");
  const quoteTotalUnits = document.getElementById("quoteTotalUnits");
  const quoteGrandTotal = document.getElementById("quoteGrandTotal");
  const btnSaveQuoteOnly = document.getElementById("btnSaveQuoteOnly");
  const btnDownloadQuotePng = document.getElementById("btnDownloadQuotePng");

  // Estado inicial (inicia en 0 registros si no hay nada guardado)
  let personnel = loadJson(STORAGE_KEY, []);
  let events = loadJson(EVENTS_STORAGE_KEY, []);
  let companyProfile = loadJson(COMPANY_STORAGE_KEY, {
    name: "Seguridad de Eventos Margarita",
    logoDataUrl: "",
  });

  let currentStage = "por_concretar";
  let lastSavedEventId = null;
  let activeQuoteEventId = null;
  let draftQuoteItems = [];

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function savePersonnel() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(personnel));
  }

  function saveEvents() {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
  }

  function saveCompanyProfile() {
    localStorage.setItem(COMPANY_STORAGE_KEY, JSON.stringify(companyProfile));
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text ?? "";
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

    const isActiveView = sectionKey === "personas-activas";
    const isEventsView = sectionKey === "eventos";

    viewActive.classList.toggle("active", isActiveView);
    viewEventos.classList.toggle("active", isEventsView);
    viewPending.classList.toggle("active", !isActiveView && !isEventsView);

    btnOpenModal.classList.toggle("hidden", !isActiveView);
    btnOpenEventModal.classList.toggle("hidden", !isEventsView);

    if (isEventsView) {
      renderEvents();
    }

    closeSidebar();
  }

  // Modal Asignar Personal
  function openModal() {
    assignForm.reset();
    inputStartTime.value = getCurrentTimeHHMM();
    assignModal.classList.remove("hidden");
    document.getElementById("inputName").focus();
  }

  function closeModal() {
    assignModal.classList.add("hidden");
  }

  // Renderizado — Personas Activas
  function renderPersonnel() {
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

  // Modal y Renderizado — Eventos
  function openEventModal(eventObj = null) {
    eventForm.reset();
    postSaveQuoteBanner.classList.add("hidden");
    lastSavedEventId = null;

    if (eventObj) {
      eventModalTitle.textContent = "Editar evento";
      eventForm.id.value = eventObj.id;
      eventForm.name.value = eventObj.name;
      eventForm.client.value = eventObj.client;
      eventForm.eventType.value = eventObj.eventType;
      eventForm.location.value = eventObj.location;
      eventForm.date.value = eventObj.date;
      eventForm.schedule.value = eventObj.schedule;
      eventForm.notes.value = eventObj.notes || "";
    } else {
      eventModalTitle.textContent = "Nuevo evento";
      eventForm.id.value = "";
    }

    eventModal.classList.remove("hidden");
    document.getElementById("inputEventName").focus();
  }

  function closeEventModal() {
    eventModal.classList.add("hidden");
  }

  function updateEventCounts() {
    const pCount = events.filter((e) => e.stage === "por_concretar").length;
    const cCount = events.filter((e) => e.stage === "concretado").length;
    const rCount = events.filter((e) => e.stage === "realizado").length;

    countPendingEvents.textContent = pCount;
    countConfirmedEvents.textContent = cCount;
    countCompletedEvents.textContent = rCount;

    tabCountPending.textContent = pCount;
    tabCountConfirmed.textContent = cCount;
    tabCountCompleted.textContent = rCount;
  }

  function renderEvents() {
    updateEventCounts();

    stageTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.stage === currentStage);
    });

    const filtered = events.filter((e) => e.stage === currentStage);

    if (filtered.length === 0) {
      eventsEmptyState.classList.remove("hidden");
      eventsGrid.classList.add("hidden");
      eventsGrid.innerHTML = "";
      return;
    }

    eventsEmptyState.classList.add("hidden");
    eventsGrid.classList.remove("hidden");

    eventsGrid.innerHTML = filtered
      .map(
        (ev) => `
        <article class="event-card">
          <div>
            <div class="event-card-top">
              <div>
                <h3 class="event-title">${escapeHtml(ev.name)}</h3>
                <p class="event-client">${escapeHtml(ev.client)}</p>
              </div>
              <span class="event-type-tag">${escapeHtml(ev.eventType)}</span>
            </div>

            <div class="event-meta" style="margin-top: 10px;">
              <span>📍 ${escapeHtml(ev.location)}</span>
              <span>📅 ${escapeHtml(ev.date)} • 🕒 ${escapeHtml(ev.schedule)}</span>
            </div>

            ${
              ev.notes
                ? `<p class="event-notes" style="margin-top: 10px;">${escapeHtml(ev.notes)}</p>`
                : ""
            }
          </div>

          <div>
            <div class="event-stage-bar">
              <label for="stage-${ev.id}">Etapa:</label>
              <select
                id="stage-${ev.id}"
                class="action-select"
                data-event-action="move-stage"
                data-id="${ev.id}"
              >
                <option value="por_concretar" ${ev.stage === "por_concretar" ? "selected" : ""}>Por concretar</option>
                <option value="concretado" ${ev.stage === "concretado" ? "selected" : ""}>Concretados</option>
                <option value="realizado" ${ev.stage === "realizado" ? "selected" : ""}>Ya realizados</option>
              </select>
            </div>

            <div class="event-card-actions" style="margin-top: 10px;">
              <button
                type="button"
                class="btn btn-gold btn-sm"
                data-event-action="open-quote"
                data-id="${ev.id}"
              >
                Crear presupuesto
              </button>
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-event-action="edit"
                data-id="${ev.id}"
              >
                Editar
              </button>
              <button
                type="button"
                class="btn-remove"
                data-event-action="delete"
                data-id="${ev.id}"
              >
                Eliminar
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Presupuesto Exportable PNG
  function openQuoteModal(eventId) {
    const ev = events.find((e) => e.id === eventId);
    if (!ev) return;

    activeQuoteEventId = ev.id;
    const savedQuote = ev.quote || {
      items: [{ id: "item-1", description: "", qty: 1, rate: 0 }],
      policies: DEFAULT_POLICIES,
    };

    draftQuoteItems =
      savedQuote.items && savedQuote.items.length > 0
        ? savedQuote.items.map((it) => ({ ...it }))
        : [{ id: "item-1", description: "", qty: 1, rate: 0 }];

    quoteCompanyName.value = companyProfile.name || "";
    quoteLogoInput.value = "";
    quotePolicies.value = savedQuote.policies ?? DEFAULT_POLICIES;
    quoteEventSummary.textContent = `Evento: ${ev.name} — Cliente: ${ev.client} (${ev.location})`;

    renderQuoteItems();
    quoteModal.classList.remove("hidden");
  }

  function closeQuoteModal() {
    quoteModal.classList.add("hidden");
    activeQuoteEventId = null;
  }

  function computeQuoteTotals() {
    let units = 0;
    let total = 0;

    draftQuoteItems.forEach((item) => {
      const q = Math.max(0, Number(item.qty) || 0);
      const r = Math.max(0, Number(item.rate) || 0);
      units += q;
      total += q * r;
    });

    quoteItemCount.textContent = draftQuoteItems.length;
    quoteTotalUnits.textContent = units;
    quoteGrandTotal.textContent = `$${total.toFixed(2)}`;
    return { units, total };
  }

  function renderQuoteItems() {
    quoteItemsList.innerHTML = draftQuoteItems
      .map(
        (item, idx) => `
        <div class="quote-item-row" data-idx="${idx}">
          <input
            type="text"
            class="q-desc"
            placeholder="Cobertura, personal o equipo (Ej. Oficial de seguridad)"
            value="${escapeHtml(item.description)}"
          />
          <input
            type="number"
            class="q-qty"
            min="1"
            step="1"
            placeholder="Cant."
            value="${item.qty}"
          />
          <input
            type="number"
            class="q-rate"
            min="0"
            step="0.01"
            placeholder="Tarifa ($)"
            value="${item.rate}"
          />
          <button
            type="button"
            class="btn-remove q-del"
            title="Quitar ítem"
          >
            ✕
          </button>
        </div>
      `
      )
      .join("");

    computeQuoteTotals();
  }

  function persistQuoteToEvent(showToast = false) {
    const ev = events.find((e) => e.id === activeQuoteEventId);
    if (!ev) return;

    companyProfile.name =
      quoteCompanyName.value.trim() || "Seguridad de Eventos Margarita";
    saveCompanyProfile();

    ev.quote = {
      items: draftQuoteItems.map((it) => ({
        id: it.id,
        description: it.description.trim(),
        qty: Math.max(1, Number(it.qty) || 1),
        rate: Math.max(0, Number(it.rate) || 0),
      })),
      policies: quotePolicies.value,
      updatedAt: new Date().toISOString(),
    };

    saveEvents();
    if (showToast) {
      alert("Presupuesto guardado en el evento.");
    }
  }

  function drawEmblemOnCanvas(ctx, x, y, size) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + size / 2, y);
    ctx.lineTo(x + size, y + size * 0.22);
    ctx.lineTo(x + size * 0.88, y + size * 0.72);
    ctx.lineTo(x + size / 2, y + size);
    ctx.lineTo(x + size * 0.12, y + size * 0.72);
    ctx.lineTo(x, y + size * 0.22);
    ctx.closePath();
    ctx.fillStyle = "#1d4ed8";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#f5b800";
    ctx.stroke();

    ctx.fillStyle = "#f5b800";
    ctx.font = `bold ${Math.round(size * 0.34)}px Inter, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SM", x + size / 2, y + size * 0.52);
    ctx.restore();
  }

  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text || "").split("\n");
    const lines = [];

    paragraphs.forEach((para) => {
      const words = para.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        lines.push("");
        return;
      }
      let current = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = `${current} ${words[i]}`;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      lines.push(current);
    });

    return lines;
  }

  function exportQuoteAsPng() {
    const ev = events.find((e) => e.id === activeQuoteEventId);
    if (!ev) return;

    persistQuoteToEvent(false);

    const width = 1080;
    const height = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0a1120";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#111c33";
    ctx.fillRect(40, 40, width - 80, height - 80);
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    const renderBody = (logoImg) => {
      let y = 76;

      if (logoImg) {
        ctx.drawImage(logoImg, 72, y - 6, 72, 72);
      } else {
        drawEmblemOnCanvas(ctx, 72, y - 6, 72);
      }

      ctx.fillStyle = "#f1f5f9";
      ctx.font = "bold 28px Inter, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(
        companyProfile.name || "Seguridad de Eventos Margarita",
        164,
        y + 22
      );

      ctx.fillStyle = "#f5b800";
      ctx.font = "600 15px Inter, sans-serif";
      ctx.fillText("PRESUPUESTO DE SERVICIO DE SEGURIDAD", 164, y + 48);

      y += 100;
      ctx.strokeStyle = "#203153";
      ctx.beginPath();
      ctx.moveTo(72, y);
      ctx.lineTo(width - 72, y);
      ctx.stroke();

      y += 34;
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 14px Inter, sans-serif";
      ctx.fillText("DETALLES DEL EVENTO", 72, y);

      y += 28;
      ctx.fillStyle = "#f1f5f9";
      ctx.font = "bold 20px Inter, sans-serif";
      ctx.fillText(`${ev.name} (${ev.eventType})`, 72, y);

      y += 28;
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "16px Inter, sans-serif";
      ctx.fillText(`Cliente: ${ev.client}`, 72, y);

      y += 26;
      ctx.fillText(
        `Ubicación: ${ev.location}  |  Fecha: ${ev.date}  |  Horario: ${ev.schedule}`,
        72,
        y
      );

      y += 44;
      ctx.fillStyle = "#162441";
      ctx.fillRect(72, y, width - 144, 42);
      ctx.fillStyle = "#f5b800";
      ctx.font = "bold 14px Inter, sans-serif";
      ctx.fillText("DESCRIPCIÓN / COBERTURA", 88, y + 26);
      ctx.fillText("CANT.", 660, y + 26);
      ctx.fillText("TARIFA", 760, y + 26);
      ctx.fillText("SUBTOTAL", 875, y + 26);

      y += 42;
      let grandTotal = 0;
      ctx.font = "15px Inter, sans-serif";

      (ev.quote?.items || []).forEach((item) => {
        const qty = Number(item.qty) || 0;
        const rate = Number(item.rate) || 0;
        const sub = qty * rate;
        grandTotal += sub;

        y += 34;
        ctx.fillStyle = "#f1f5f9";
        ctx.fillText(item.description || "Servicio de seguridad", 88, y);
        ctx.fillStyle = "#cbd5e1";
        ctx.fillText(String(qty), 665, y);
        ctx.fillText(`$${rate.toFixed(2)}`, 760, y);
        ctx.fillStyle = "#f1f5f9";
        ctx.fillText(`$${sub.toFixed(2)}`, 875, y);

        ctx.strokeStyle = "rgba(32, 49, 83, 0.7)";
        ctx.beginPath();
        ctx.moveTo(72, y + 12);
        ctx.lineTo(width - 72, y + 12);
        ctx.stroke();
      });

      y += 44;
      ctx.fillStyle = "rgba(245, 184, 0, 0.14)";
      ctx.fillRect(620, y - 24, width - 692, 50);
      ctx.fillStyle = "#f5b800";
      ctx.font = "bold 20px Inter, sans-serif";
      ctx.fillText("TOTAL ESTIMADO:", 640, y + 8);
      ctx.textAlign = "right";
      ctx.fillText(`$${grandTotal.toFixed(2)}`, width - 88, y + 8);
      ctx.textAlign = "left";

      y += 72;
      ctx.fillStyle = "#f5b800";
      ctx.font = "bold 15px Inter, sans-serif";
      ctx.fillText("POLÍTICAS Y REGLAS DEL SERVICIO", 72, y);

      y += 26;
      ctx.fillStyle = "#94a3b8";
      ctx.font = "14px Inter, sans-serif";
      const policyLines = wrapLines(
        ctx,
        ev.quote?.policies || DEFAULT_POLICIES,
        width - 144
      );
      policyLines.forEach((line) => {
        if (y > height - 80) return;
        ctx.fillText(line, 72, y);
        y += 22;
      });

      const link = document.createElement("a");
      const safeName = (ev.name || "presupuesto")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      link.download = `presupuesto-${safeName || "evento"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };

    if (companyProfile.logoDataUrl) {
      const img = new Image();
      img.onload = () => renderBody(img);
      img.onerror = () => renderBody(null);
      img.src = companyProfile.logoDataUrl;
    } else {
      renderBody(null);
    }
  }

  // Listeners — Navegación y menú móvil
  openMenuBtn.addEventListener("click", openSidebar);
  closeMenuBtn.addEventListener("click", closeSidebar);
  sidebarBackdrop.addEventListener("click", closeSidebar);

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  backToActiveBtn.addEventListener("click", () =>
    switchSection("personas-activas")
  );

  // Listeners — Personas Activas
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
    renderPersonnel();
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
    renderPersonnel();
  });

  personnelTableBody.addEventListener("click", (event) => {
    const target = event.target;
    if (target.dataset.action !== "remove") return;

    const id = target.dataset.id;
    personnel = personnel.filter((p) => p.id !== id);
    savePersonnel();
    renderPersonnel();
  });

  // Listeners — Eventos
  btnOpenEventModal.addEventListener("click", () => openEventModal(null));
  closeEventModalBtn.addEventListener("click", closeEventModal);
  cancelEventModalBtn.addEventListener("click", closeEventModal);

  eventModal.addEventListener("click", (e) => {
    if (e.target === eventModal) closeEventModal();
  });

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentStage = tab.dataset.stage;
      renderEvents();
    });
  });

  eventForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = eventForm.id.value;

    const payload = {
      name: eventForm.name.value.trim(),
      client: eventForm.client.value.trim(),
      eventType: eventForm.eventType.value.trim(),
      location: eventForm.location.value.trim(),
      date: eventForm.date.value,
      schedule: eventForm.schedule.value.trim(),
      notes: eventForm.notes.value.trim(),
      stage: "por_concretar",
    };

    if (
      !payload.name ||
      !payload.client ||
      !payload.eventType ||
      !payload.location ||
      !payload.date ||
      !payload.schedule
    ) {
      return;
    }

    if (editId) {
      const idx = events.findIndex((item) => item.id === editId);
      if (idx !== -1) {
        events[idx] = { ...events[idx], ...payload };
        lastSavedEventId = events[idx].id;
      }
    } else {
      const created = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        ...payload,
        quote: {
          items: [{ id: "item-1", description: "", qty: 1, rate: 0 }],
          policies: DEFAULT_POLICIES,
        },
      };
      events.unshift(created);
      lastSavedEventId = created.id;
    }

    currentStage = "por_concretar";
    saveEvents();
    renderEvents();
    postSaveQuoteBanner.classList.remove("hidden");
  });

  btnCreateQuoteFromModal.addEventListener("click", () => {
    const targetId = lastSavedEventId;
    closeEventModal();
    if (targetId) openQuoteModal(targetId);
  });

  eventsGrid.addEventListener("change", (e) => {
    const target = e.target;
    if (target.dataset.eventAction !== "move-stage") return;
    const ev = events.find((item) => item.id === target.dataset.id);
    if (!ev) return;
    ev.stage = target.value;
    saveEvents();
    renderEvents();
  });

  eventsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-event-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.eventAction;

    if (action === "open-quote") {
      openQuoteModal(id);
    } else if (action === "edit") {
      const ev = events.find((item) => item.id === id);
      if (ev) openEventModal(ev);
    } else if (action === "delete") {
      events = events.filter((item) => item.id !== id);
      saveEvents();
      renderEvents();
    }
  });

  // Listeners — Presupuesto PNG
  closeQuoteModalBtn.addEventListener("click", closeQuoteModal);
  quoteModal.addEventListener("click", (e) => {
    if (e.target === quoteModal) closeQuoteModal();
  });

  quoteLogoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      companyProfile.logoDataUrl = String(reader.result || "");
      saveCompanyProfile();
    };
    reader.readAsDataURL(file);
  });

  btnUseEmblem.addEventListener("click", () => {
    companyProfile.logoDataUrl = "";
    quoteLogoInput.value = "";
    saveCompanyProfile();
  });

  btnAddQuoteItem.addEventListener("click", () => {
    draftQuoteItems.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      description: "",
      qty: 1,
      rate: 0,
    });
    renderQuoteItems();
  });

  quoteItemsList.addEventListener("input", (e) => {
    const row = e.target.closest(".quote-item-row");
    if (!row) return;
    const idx = Number(row.dataset.idx);
    const item = draftQuoteItems[idx];
    if (!item) return;

    if (e.target.classList.contains("q-desc")) item.description = e.target.value;
    if (e.target.classList.contains("q-qty")) item.qty = e.target.value;
    if (e.target.classList.contains("q-rate")) item.rate = e.target.value;

    computeQuoteTotals();
  });

  quoteItemsList.addEventListener("click", (e) => {
    if (!e.target.classList.contains("q-del")) return;
    const row = e.target.closest(".quote-item-row");
    if (!row) return;
    const idx = Number(row.dataset.idx);
    draftQuoteItems.splice(idx, 1);
    if (draftQuoteItems.length === 0) {
      draftQuoteItems.push({ id: "item-1", description: "", qty: 1, rate: 0 });
    }
    renderQuoteItems();
  });

  btnSaveQuoteOnly.addEventListener("click", () => persistQuoteToEvent(true));
  btnDownloadQuotePng.addEventListener("click", exportQuoteAsPng);

  // Render inicial
  renderPersonnel();
  renderEvents();
})();
