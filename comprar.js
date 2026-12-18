// Venta de Jotahcron.pdf: botón → elegir idioma → pagar en Hotmart → Hotmart entrega el PDF.
// Para activar la venta pega aquí el link de checkout de Hotmart de cada idioma
// (Hotmart → Productos → tu producto → Herramientas/Links de venta → "Checkout").
const PRECIO = "US$ 3.90";
const CHECKOUT = {
  es: "https://pay.hotmart.com/S109042733Q",
  en: "https://pay.hotmart.com/I109042751T",
  pt: "https://pay.hotmart.com/W109042762K",
};

const TXT = {
  es: {
    boton: "Quiero ver Jotahcron.pdf",
    titulo: "Jotahcron.pdf en español",
    texto: "Para ver el PDF debes pagar",
    pagar: "Pagar y ver el PDF",
    nota: "Pago seguro con Hotmart (tarjeta y medios de pago de tu país). Apenas pagas, Hotmart te da acceso al PDF y te lo manda a tu correo.",
    pronto: "Muy pronto disponible",
    volver: "← Cambiar idioma",
    cerrar: "Cerrar",
  },
  en: {
    boton: "I want to see Jotahcron.pdf",
    titulo: "Jotahcron.pdf in English",
    texto: "To see the PDF you need to pay",
    pagar: "Pay and see the PDF",
    nota: "Secure payment with Hotmart (cards and local payment methods). Right after paying, Hotmart gives you access to the PDF and emails it to you.",
    pronto: "Available very soon",
    volver: "← Change language",
    cerrar: "Close",
  },
  pt: {
    boton: "Quero ver o Jotahcron.pdf",
    titulo: "Jotahcron.pdf em português",
    texto: "Para ver o PDF você precisa pagar",
    pagar: "Pagar e ver o PDF",
    nota: "Pagamento seguro com a Hotmart (cartão, Pix e meios do seu país). Assim que você paga, a Hotmart libera o PDF e envia para o seu e-mail.",
    pronto: "Disponível em breve",
    volver: "← Trocar idioma",
    cerrar: "Fechar",
  },
};

const $ = (id) => document.getElementById(id);
const nav = (navigator.language || "es").slice(0, 2);
const idiomaNavegador = TXT[nav] ? nav : "es";

$("pdf-label").textContent = TXT[idiomaNavegador].boton;
$("buy-close").setAttribute("aria-label", TXT[idiomaNavegador].cerrar);

const dialogo = $("buy");

function mostrarIdiomas() {
  $("step-lang").hidden = false;
  $("step-pay").hidden = true;
}

function mostrarPago(lang) {
  const t = TXT[lang];
  const link = CHECKOUT[lang];
  $("pay-title").textContent = t.titulo;
  $("pay-text").textContent = t.texto;
  $("pay-price").textContent = PRECIO;
  $("pay-note").textContent = t.nota;
  $("pay-back").textContent = t.volver;
  const pagar = $("pay-link");
  if (link) {
    pagar.textContent = t.pagar;
    pagar.href = link;
    pagar.removeAttribute("aria-disabled");
  } else {
    pagar.textContent = t.pronto;
    pagar.removeAttribute("href");
    pagar.setAttribute("aria-disabled", "true");
  }
  $("step-lang").hidden = true;
  $("step-pay").hidden = false;
}

$("pdf-open").addEventListener("click", () => {
  mostrarIdiomas();
  dialogo.showModal();
});
$("buy-close").addEventListener("click", () => dialogo.close());
$("pay-back").addEventListener("click", mostrarIdiomas);
dialogo.addEventListener("click", (e) => {
  if (e.target === dialogo) dialogo.close();
});
document.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => mostrarPago(b.dataset.lang))
);
