import assert from "node:assert/strict";
import { test } from "node:test";
import { buildMessage } from "./quote-form.ts";

test("solo el servicio", () => {
  assert.equal(
    buildMessage({ svc: "Mantención integral", nom: "  ", dir: "", btu: "", msg: "" }),
    "Hola, quiero cotizar: Mantención integral.",
  );
});

test("todos los campos", () => {
  assert.equal(
    buildMessage({ svc: "Instalación de equipo", nom: " Ana ", dir: "Calle 1, Maipú", btu: "12.000 BTU", msg: "Es urgente" }),
    "Hola, quiero cotizar: Instalación de equipo. Soy Ana. Dirección: Calle 1, Maipú. Equipo/espacio: 12.000 BTU. Es urgente",
  );
});
