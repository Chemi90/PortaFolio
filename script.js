const header = document.querySelector(".masthead");
const toggle = header.querySelector(".menu-button");
const menu = header.querySelector("nav");
const links = [...header.querySelectorAll("nav a, .button")];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

toggle.hidden = false;
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia("(max-width: 700px)").addEventListener("change", () => setMenu(false));

// La sección de contacto puede ser más baja que la ventana.
let current = -1;
function markSection() {
  const cutoff = header.offsetHeight + Math.min(140, window.innerHeight * 0.18);
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atEnd
    ? sections.length - 1
    : sections.findLastIndex(section => section.getBoundingClientRect().top <= cutoff);
  if (index === current) return;
  current = index;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

markSection();
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);

const copyButton = document.querySelector(".copy");
const copyResult = document.querySelector(".copy-result");
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  let timer;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector(".email-line a").textContent);
      copyResult.textContent = "Correo copiado";
    } catch {
      copyResult.textContent = "Selecciona la dirección para copiarla.";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { copyResult.textContent = ""; }, 3000);
  });
}

const form = document.querySelector("#contactForm");
const button = form.querySelector("button");
const label = button.querySelector("span");
const statusLine = form.querySelector(".form-status");
const storageKey = "portfolio-contact-last-submit";
const local = location.protocol === "file:" ||
  ["localhost", "127.0.0.1", "[::1]", "0.0.0.0"].includes(location.hostname);

function lastSubmit() {
  try {
    return Number(localStorage.getItem(storageKey)) || 0;
  } catch {
    return 0;
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (button.disabled) return;
  const data = new FormData(form);
  if (data.get("_gotcha")) {
    form.reset();
    statusLine.textContent = "Gracias por escribir.";
    return;
  }
  if (!data.get("name").trim() || !data.get("message").trim()) {
    statusLine.textContent = "Escribe tu nombre y un mensaje.";
    return;
  }
  if (local) {
    statusLine.textContent = "Prueba local completada. No se ha enviado ningún dato.";
    form.reset();
    return;
  }
  const remaining = lastSubmit() + 90000 - Date.now();
  if (remaining > 0) {
    statusLine.textContent = `Espera ${Math.ceil(remaining / 1000)} s antes de volver a enviar.`;
    return;
  }

  button.disabled = true;
  label.textContent = "Enviando…";
  statusLine.textContent = "";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error("Error de envío");
    form.reset();
    statusLine.textContent = "Mensaje enviado. Gracias por escribir.";
    try {
      localStorage.setItem(storageKey, String(Date.now()));
    } catch {
      // Un navegador con almacenamiento bloqueado puede enviar el formulario.
    }
  } catch {
    statusLine.textContent = "No se pudo confirmar el envío. También puedes escribirme por correo.";
  } finally {
    button.disabled = false;
    label.textContent = "Enviar mensaje";
  }
});
