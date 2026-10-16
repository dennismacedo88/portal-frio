// Roda com: npm test  (node --test, sem dependências; o Node lê .ts direto)
import { test } from "node:test";
import assert from "node:assert/strict";
import { UNIDADES } from "../src/config/unidades.ts";
import { formatarTelefone, formatarTelefoneInternacional, linkWhatsApp, numeroValido } from "../src/lib/whatsapp.ts";
import { formatarFaixaBtu } from "../src/lib/btu.ts";

const esperado = {
  parnaiba: { prefixo: "https://wa.me/5586995127296?text=", exibir: "(86) 99512-7296", internacional: "+55 86 99512-7296" },
  teresina: { prefixo: "https://wa.me/5586994240073?text=", exibir: "(86) 99424-0073", internacional: "+55 86 99424-0073" },
};

for (const u of UNIDADES) {
  test(`${u.cidade}: número começa com 55, tem 13 dígitos e só números`, () => {
    assert.match(u.whatsapp, /^\d+$/);
    assert.equal(u.whatsapp.length, 13);
    assert.ok(u.whatsapp.startsWith("55"));
    assert.ok(numeroValido(u.whatsapp));
  });

  test(`${u.cidade}: link começa exatamente com ${esperado[u.id].prefixo}`, () => {
    const msg = `Olá, PortalFrio ${u.cidade}! Tenho interesse nos ar-condicionados Hisense (9.000 a 24.000 BTUs). Pode me passar as opções e mais informações?`;
    const link = linkWhatsApp(u.whatsapp, msg);
    assert.ok(link?.startsWith(esperado[u.id].prefixo), link ?? "null");
    assert.equal(decodeURIComponent(link.slice(esperado[u.id].prefixo.length)), msg);
  });

  test(`${u.cidade}: exibição ${esperado[u.id].exibir}`, () => {
    assert.equal(formatarTelefone(u.whatsapp), esperado[u.id].exibir);
  });

  test(`${u.cidade}: formato internacional (dados estruturados) ${esperado[u.id].internacional}`, () => {
    assert.equal(formatarTelefoneInternacional(u.whatsapp), esperado[u.id].internacional);
  });
}

test("número placeholder/inválido não gera link", () => {
  for (const ruim of ["", "86995127296", "55869951272", "55 86 99512-7296", "5586XXXXXXXXX"]) {
    assert.equal(linkWhatsApp(ruim, "teste"), null, ruim);
  }
});

test("faixa de BTUs formatada", () => {
  assert.equal(formatarFaixaBtu(9000, 24000), "9.000 a 24.000 BTUs");
});
