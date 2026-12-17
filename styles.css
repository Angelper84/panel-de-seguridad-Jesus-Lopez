:root {
  --bg-navy: #0a1120;
  --bg-sidebar: #0d1629;
  --bg-card: #111c33;
  --bg-card-hover: #162441;
  --border: #203153;
  --border-strong: #2d4473;

  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;

  --cobalt: #2563eb;
  --cobalt-hover: #1d4ed8;
  --cobalt-soft: rgba(37, 99, 235, 0.16);

  --gold: #f5b800;
  --gold-hover: #eab308;
  --gold-soft: rgba(245, 184, 0, 0.15);

  --success: #22c55e;
  --success-soft: rgba(34, 197, 94, 0.15);

  --danger: #ef4444;
  --danger-soft: rgba(239, 68, 68, 0.15);

  --radius: 14px;
  --radius-sm: 10px;
  --sidebar-width: 260px;
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background-color: var(--bg-navy);
  color: var(--text-primary);
  line-height: 1.5;
  min-height: 100vh;
}

button,
input,
select,
textarea {
  font-family: inherit;
}

.hidden {
  display: none !important;
}

.text-right {
  text-align: right;
}

/* Layout principal */
.app-shell {
  display: flex;
  min-height: 100vh;
}

/* Sidebar */
.sidebar {
  width: var(--sidebar-width);
  background-color: var(--bg-sidebar);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 20px 14px;
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 40;
  transition: transform 0.25s ease;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 22px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}

.brand-badge {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--cobalt), #1e40af);
  border: 1px solid rgba(245, 184, 0, 0.55);
  color: var(--gold);
  font-weight: 700;
  font-size: 0.95rem;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.brand-subtitle {
  font-size: 0.75rem;
  color: var(--gold);
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 11px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-primary);
}

.nav-item.active {
  background: var(--cobalt-soft);
  border-color: rgba(37, 99, 235, 0.45);
  color: var(--text-primary);
}

.nav-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-muted);
  flex-shrink: 0;
}

.nav-item.active .nav-dot {
  background: var(--gold);
  box-shadow: 0 0 8px rgba(245, 184, 0, 0.7);
}

.sidebar-footer {
  padding-top: 16px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.status-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.live-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
}

.phase-tag {
  font-size: 0.72rem;
  color: var(--text-muted);
}

/* Main area */
.main-area {
  flex: 1;
  margin-left: var(--sidebar-width);
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 28px;
  border-bottom: 1px solid var(--border);
  background: rgba(10, 17, 32, 0.85);
  backdrop-filter: blur(8px);
  position: sticky;
  top: 0;
  z-index: 20;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.view-title {
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.view-subtitle {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.content {
  padding: 24px 28px 40px;
  max-width: 1320px;
  width: 100%;
}

.view-section {
  display: none;
}

.view-section.active {
  display: block;
}

/* Botones */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s ease, transform 0.1s ease, border-color 0.18s ease;
  white-space: nowrap;
}

.btn:active {
  transform: translateY(1px);
}

.btn-sm {
  padding: 7px 12px;
  font-size: 0.8rem;
}

.btn-gold {
  background: var(--gold);
  color: #0a1120;
}

.btn-gold:hover {
  background: var(--gold-hover);
}

.btn-cobalt {
  background: var(--cobalt);
  color: #fff;
}

.btn-cobalt:hover {
  background: var(--cobalt-hover);
}

.btn-ghost {
  background: transparent;
  border-color: var(--border-strong);
  color: var(--text-secondary);
}

.btn-ghost:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}

.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-primary);
  font-size: 1rem;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.mobile-only {
  display: none;
}

/* KPIs */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 22px;
}

.kpi-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-top: 3px solid var(--success);
  border-radius: var(--radius);
  padding: 20px;
}

.kpi-card.kpi-cobalt {
  border-top-color: var(--cobalt);
}

.kpi-card.kpi-gold {
  border-top-color: var(--gold);
}

.kpi-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.kpi-value {
  font-size: 2.2rem;
  font-weight: 700;
  margin: 8px 0 4px;
  color: var(--text-primary);
}

.kpi-meta {
  font-size: 0.8rem;
  color: var(--text-muted);
}

/* Tarjeta principal */
.panel-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.panel-title {
  font-size: 1.05rem;
  font-weight: 600;
}

.panel-subtitle {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.badge-counter {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--cobalt-soft);
  color: #93c5fd;
  border: 1px solid rgba(37, 99, 235, 0.35);
}

/* Pestañas de etapas de eventos */
.stage-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.stage-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--bg-navy);
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.stage-tab:hover {
  color: var(--text-primary);
  border-color: var(--border-strong);
}

.stage-tab.active {
  background: var(--cobalt-soft);
  border-color: var(--cobalt);
  color: var(--text-primary);
}

.tab-pill {
  background: rgba(255, 255, 255, 0.08);
  color: var(--gold);
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 0.75rem;
}

/* Estado vacío */
.empty-state {
  text-align: center;
  padding: 48px 20px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-sm);
  background: rgba(10, 17, 32, 0.35);
}

.empty-icon {
  font-size: 2rem;
  margin-bottom: 10px;
}

.empty-state h3 {
  font-size: 1rem;
  margin-bottom: 6px;
}

.empty-state p {
  font-size: 0.88rem;
  color: var(--text-secondary);
  max-width: 420px;
  margin: 0 auto;
}

/* Tabla */
.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
  min-width: 780px;
}

.data-table th {
  text-align: left;
  padding: 12px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  border-bottom: 1px solid var(--border);
}

.data-table td {
  padding: 14px 10px;
  border-bottom: 1px solid rgba(32, 49, 83, 0.65);
  vertical-align: middle;
}

.data-table tbody tr:hover {
  background: var(--bg-card-hover);
}

.person-name {
  font-weight: 600;
  color: var(--text-primary);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
}

.status-activo {
  background: var(--success-soft);
  color: #4ade80;
}

.status-en_ronda {
  background: var(--cobalt-soft);
  color: #60a5fa;
}

.status-en_relevo {
  background: var(--gold-soft);
  color: var(--gold);
}

.row-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.action-select {
  background: var(--bg-navy);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 0.78rem;
  cursor: pointer;
}

.btn-remove {
  background: var(--danger-soft);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-remove:hover {
  background: rgba(239, 68, 68, 0.25);
}

/* Grid y tarjetas de eventos */
.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 16px;
}

.event-card {
  background: rgba(10, 17, 32, 0.55);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.event-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.event-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.event-client {
  font-size: 0.82rem;
  color: var(--gold);
  font-weight: 500;
  margin-top: 2px;
}

.event-type-tag {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--cobalt-soft);
  color: #93c5fd;
  white-space: nowrap;
}

.event-meta {
  display: grid;
  gap: 5px;
  font-size: 0.83rem;
  color: var(--text-secondary);
}

.event-notes {
  font-size: 0.82rem;
  color: var(--text-muted);
  background: rgba(17, 28, 51, 0.7);
  border-left: 2px solid var(--cobalt);
  padding: 8px 10px;
  border-radius: 0 6px 6px 0;
}

.event-stage-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}

.event-stage-bar label {
  font-size: 0.76rem;
  color: var(--text-muted);
}

.event-card-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* Módulo pendiente */
.pending-card {
  max-width: 560px;
  margin: 40px auto;
  text-align: center;
  padding: 44px 28px;
}

.pending-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--gold-soft);
  color: var(--gold);
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 14px;
}

.pending-title {
  font-size: 1.4rem;
  margin-bottom: 10px;
}

.pending-text {
  color: var(--text-secondary);
  font-size: 0.92rem;
  margin-bottom: 24px;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(4, 9, 18, 0.78);
  backdrop-filter: blur(4px);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 60;
}

.modal-card {
  width: 100%;
  max-width: 600px;
  background: var(--bg-card);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.modal-card-wide {
  max-width: 680px;
}

.modal-card-xl {
  max-width: 960px;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 22px;
  border-bottom: 1px solid var(--border);
}

.modal-header h2 {
  font-size: 1.1rem;
  margin-bottom: 2px;
}

.modal-header p {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.modal-form {
  padding: 22px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.form-span-2 {
  grid-column: 1 / -1;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.form-group input,
.form-group select,
.form-group textarea {
  background: var(--bg-navy);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  padding: 10px 12px;
  color: var(--text-primary);
  font-size: 0.9rem;
  outline: none;
  resize: vertical;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--cobalt);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);
}

.post-save-banner {
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  background: var(--gold-soft);
  border: 1px solid rgba(245, 184, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.post-save-banner strong {
  display: block;
  font-size: 0.88rem;
  color: var(--gold);
}

.post-save-banner span {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

/* Constructor de presupuesto */
.quote-layout {
  display: grid;
  grid-template-columns: 1.55fr 0.85fr;
  gap: 20px;
  max-height: 78vh;
  overflow-y: auto;
}

.quote-controls {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.quote-block {
  background: rgba(10, 17, 32, 0.45);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 14px;
}

.quote-block h3 {
  font-size: 0.92rem;
  margin-bottom: 10px;
  color: var(--text-primary);
}

.quote-block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.quote-block-head h3 {
  margin-bottom: 0;
}

.logo-row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.logo-row input[type="file"] {
  flex: 1;
  min-width: 180px;
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.quote-items-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.quote-item-row {
  display: grid;
  grid-template-columns: 2fr 0.8fr 1fr auto;
  gap: 8px;
  align-items: center;
}

.quote-item-row input {
  background: var(--bg-card);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  padding: 8px 10px;
  color: var(--text-primary);
  font-size: 0.84rem;
  width: 100%;
}

.quote-summary-box {
  background: rgba(10, 17, 32, 0.65);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-self: start;
  position: sticky;
  top: 0;
}

.quote-summary-box h3 {
  font-size: 0.98rem;
  color: var(--gold);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  font-size: 1rem;
}

.summary-total strong {
  font-size: 1.35rem;
  color: var(--gold);
}

.quote-export-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 6px;
}

/* Backdrop móvil */
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(4, 9, 18, 0.65);
  z-index: 30;
  display: none;
}

.sidebar-backdrop.open {
  display: block;
}

/* Responsive */
@media (max-width: 900px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .main-area {
    margin-left: 0;
  }

  .mobile-only {
    display: grid;
  }

  .topbar {
    padding: 16px 18px;
  }

  .content {
    padding: 18px 18px 32px;
  }

  .kpi-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .quote-layout {
    grid-template-columns: 1fr;
  }

  .quote-item-row {
    grid-template-columns: 1fr 1fr;
  }

  .quote-item-row .q-desc {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .topbar {
    flex-wrap: wrap;
  }

  .topbar-right {
    width: 100%;
  }

  .topbar-right .btn {
    width: 100%;
  }
}
