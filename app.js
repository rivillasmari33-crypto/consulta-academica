import {
  DEMO_CREDENTIALS,
  MENU_OPTIONS,
  PLAN_ESTUDIOS_DATA,
  STUDENT_PROFILE,
  getPeriodAverage
} from './data.js';
import { renderLoginView, validateDemoLogin } from './views/loginView.js';
import { renderPlanEstudiosView } from './views/planEstudiosView.js';
import { renderAsignaturasView } from './views/asignaturasView.js';
import { renderNotasView } from './views/notasView.js';
import { renderHorarioView } from './views/horarioView.js';

const STORAGE_KEY = 'siiub_demo_session';
const VIRTUAL_SHEET_VIEWPORT = 960;

const MENU_BULLET_SVG = `
  <svg class="menu-icon" viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="7" fill="#8b090d" />
    <path d="M 4.5 8.5 L 7 11 L 11.5 5.5" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
`;

const LOGOUT_ICON_SVG = `
  <svg class="logout-icon" viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="9" r="7.5" fill="#9c0b0f" stroke="#222222" stroke-width="1" />
    <path d="M 9 4.5 L 9 8.8" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
    <path d="M 6.2 6.2 A 4 4 0 1 0 11.8 6.2" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" />
  </svg>
`;

const VIEW_RENDERERS = {
  plan: renderPlanEstudiosView,
  asignaturas: renderAsignaturasView,
  notas: renderNotasView,
  horario: renderHorarioView
};

const state = loadInitialState();

function loadInitialState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.authenticated === 'boolean') {
        const validSection = VIEW_RENDERERS[parsed.activeSection]
          ? parsed.activeSection
          : 'plan';
        return {
          authenticated: parsed.authenticated,
          activeSection: validSection,
          loginFeedback: null,
          loginFormValues: {}
        };
      }
    }
  } catch {
    // Ignore storage access errors
  }

  return {
    authenticated: false,
    activeSection: 'plan',
    loginFeedback: null,
    loginFormValues: {}
  };
}

function saveSessionState() {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        authenticated: state.authenticated,
        activeSection: state.activeSection
      })
    );
  } catch {
    // Ignore storage access errors
  }
}

function applyResponsiveSheetScale() {
  const sheet = document.querySelector('.siiub-sheet');
  const viewport = document.querySelector('.siiub-viewport');
  if (!sheet || !viewport) {
    return;
  }

  const width = window.innerWidth;
  if (width < VIRTUAL_SHEET_VIEWPORT) {
    const scale = Math.max(0.32, width / VIRTUAL_SHEET_VIEWPORT);
    sheet.style.setProperty('--sheet-scale', String(scale));
    if ('zoom' in sheet.style) {
      sheet.style.zoom = String(scale);
      sheet.style.transform = '';
      viewport.style.height = '';
    } else {
      sheet.style.transform = `scale(${scale})`;
      viewport.style.height = `${sheet.offsetHeight * scale}px`;
    }
  } else {
    sheet.style.setProperty('--sheet-scale', '1');
    sheet.style.zoom = '';
    sheet.style.transform = '';
    viewport.style.height = '';
  }
}

function renderShell() {
  const currentMenu =
    MENU_OPTIONS.find((item) => item.id === state.activeSection) || MENU_OPTIONS[0];
  const renderSectionContent = VIEW_RENDERERS[currentMenu.id] || renderPlanEstudiosView;

  const menuHtml = MENU_OPTIONS.map((item) => {
    const activeClass = item.id === currentMenu.id ? 'is-active' : '';
    return `
      <li>
        <button
          type="button"
          class="menu-btn ${activeClass}"
          data-section="${item.id}"
          aria-current="${item.id === currentMenu.id ? 'page' : 'false'}"
        >
          ${MENU_BULLET_SVG}
          <span>${item.label}</span>
        </button>
      </li>
    `;
  }).join('');

  return `
    <div class="siiub-viewport">
      <div class="siiub-sheet">
        <header class="siiub-header">
          <img
            src="./assets/svg/header-wave.svg"
            alt="Sistema Integrado de Información"
            class="header-wave-img"
          />
          <img
            src="./assets/svg/logo-consulta.svg"
            alt="Consulta Académica"
            class="header-consulta-logo"
          />
          <div class="header-section-tag">${currentMenu.headerTag}</div>
        </header>

        <div class="siiub-body">
          <aside class="siiub-sidebar">
            <h2 class="sidebar-heading">MENÚ DE OPCIONES</h2>
            <ul class="menu-list">
              ${menuHtml}
            </ul>

            <h2 class="sidebar-heading profile-heading">PERFIL DE USUARIO</h2>
            <div class="profile-info">
              <div class="profile-name">${STUDENT_PROFILE.fullName}</div>
              <div>${STUDENT_PROFILE.email}</div>
              <div>${STUDENT_PROFILE.code}</div>
            </div>

            <button type="button" id="logout-btn" class="logout-btn">
              ${LOGOUT_ICON_SVG}
              <span>-CERRAR SESIÓN</span>
            </button>
          </aside>

          <main class="siiub-main" id="main-content">
            ${renderSectionContent()}
          </main>
        </div>

        <footer class="siiub-footer">
          <img
            src="./assets/svg/footer-wave.svg"
            alt="Universidad de Boyacá - Siiub"
            class="footer-wave-img"
          />
        </footer>
      </div>
    </div>
  `;
}

function escapePdfText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function encodeWinAnsiBytes(str) {
  const bytes = [];
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    bytes.push(code <= 0xff ? code : 0x3f);
  }
  return new Uint8Array(bytes);
}

function generatePeriodPdfBlob(periodData) {
  const periodAverage = getPeriodAverage(periodData);
  const lines = [
    { text: 'SISTEMA INTEGRADO DE INFORMACIÓN - SIIUB (DEMOSTRACIÓN NO OFICIAL)', size: 11.5, bold: true, y: 760 },
    { text: 'CONSULTA ACADÉMICA - PLAN DE ESTUDIOS (DOCUMENTO NO VÁLIDO)', size: 10, bold: true, y: 742 },
    { text: `Estudiante: ${STUDENT_PROFILE.fullName}`, size: 9.5, bold: false, y: 716 },
    { text: `Correo: ${STUDENT_PROFILE.email}   |   Código: ${STUDENT_PROFILE.code}`, size: 9.5, bold: false, y: 702 },
    {
      text: `Periodo Académico: ${periodData.period}   |   Promedio semestre: ${periodAverage}   |   Situación: ${periodData.status}`,
      size: 9.5,
      bold: true,
      y: 682
    },
    { text: 'CÓDIGO      ASIGNATURA                                                NOTA', size: 9.5, bold: true, y: 656 }
  ];

  let yPos = 638;
  for (const subject of periodData.subjects) {
    const code = subject.code.padEnd(10, ' ');
    const name = subject.name.slice(0, 48).padEnd(50, ' ');
    lines.push({
      text: `${code}  ${name} ${subject.grade}`,
      size: 9.5,
      bold: false,
      y: yPos
    });
    yPos -= 16;
  }

  lines.push({
    text: 'DEMOSTRACIÓN NO OFICIAL: Documento ficticio, NO constituye certificación oficial.',
    size: 8.5,
    bold: true,
    y: Math.max(80, yPos - 28)
  });

  const streamOps = ['BT'];
  for (const line of lines) {
    const fontRef = line.bold ? '/F2' : '/F1';
    streamOps.push(`${fontRef} ${line.size} Tf`);
    streamOps.push(`1 0 0 1 50 ${line.y} Tm`);
    streamOps.push(`(${escapePdfText(line.text)}) Tj`);
  }
  streamOps.push('ET');
  const streamText = streamOps.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamText.length} >>\nstream\n${streamText}\nendstream\nendobj\n`
  ];

  let pdfBody = '%PDF-1.4\n';
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(pdfBody.length);
    pdfBody += obj;
  }

  const xrefOffset = pdfBody.length;
  pdfBody += `xref\n0 ${objects.length + 1}\n`;
  pdfBody += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdfBody += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdfBody += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([encodeWinAnsiBytes(pdfBody)], { type: 'application/pdf' });
}

function handleDownloadPeriodPdf(periodCode) {
  const periodData = PLAN_ESTUDIOS_DATA.find((item) => item.period === periodCode);
  if (!periodData) {
    return;
  }

  const blob = generatePeriodPdfBlob(periodData);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `plan_estudios_${periodData.period}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function bindLoginEvents() {
  const form = document.getElementById('login-form');
  const forgotBtn = document.getElementById('forgot-password-btn');

  if (forgotBtn) {
    forgotBtn.addEventListener('click', () => {
      state.loginFormValues = {
        username: document.getElementById('login-username')?.value || '',
        password: '',
        code: document.getElementById('login-code')?.value || ''
      };
      state.loginFeedback = {
        type: 'info',
        message: `Acceso de demostración (sin conexión institucional): Usuario "${DEMO_CREDENTIALS.email}", Contraseña ficticia "${DEMO_CREDENTIALS.password}" y Código ficticio "${DEMO_CREDENTIALS.code}".`
      };
      renderApp();
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const username = document.getElementById('login-username')?.value || '';
      const password = document.getElementById('login-password')?.value || '';
      const code = document.getElementById('login-code')?.value || '';

      const result = validateDemoLogin({ username, password, code });
      if (!result.ok) {
        state.loginFormValues = { username, password: '', code };
        state.loginFeedback = { type: 'error', message: result.message };
        renderApp();
        return;
      }

      state.authenticated = true;
      state.activeSection = 'plan';
      state.loginFeedback = null;
      state.loginFormValues = {};
      saveSessionState();
      renderApp();
      window.scrollTo(0, 0);
    });
  }
}

function bindShellEvents() {
  document.querySelectorAll('[data-section]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextSection = button.getAttribute('data-section');
      if (nextSection && VIEW_RENDERERS[nextSection] && nextSection !== state.activeSection) {
        state.activeSection = nextSection;
        saveSessionState();
        renderApp();
        window.scrollTo(0, 0);
      }
    });
  });

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      state.authenticated = false;
      state.activeSection = 'plan';
      state.loginFeedback = null;
      state.loginFormValues = {};
      saveSessionState();
      renderApp();
      window.scrollTo(0, 0);
    });
  }

  document.querySelectorAll('[data-download-period]').forEach((button) => {
    button.addEventListener('click', () => {
      const period = button.getAttribute('data-download-period');
      if (period) {
        handleDownloadPeriodPdf(period);
      }
    });
  });
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) {
    return;
  }

  if (!state.authenticated) {
    document.body.className = 'mode-login';
    root.innerHTML = renderLoginView({
      feedback: state.loginFeedback,
      formValues: state.loginFormValues
    });
    bindLoginEvents();
    return;
  }

  document.body.className = 'mode-shell';
  root.innerHTML = renderShell();
  bindShellEvents();
  applyResponsiveSheetScale();
}

window.addEventListener('resize', () => {
  if (state.authenticated) {
    applyResponsiveSheetScale();
  }
});

renderApp();
