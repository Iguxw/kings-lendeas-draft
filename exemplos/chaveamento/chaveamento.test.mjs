import assert from "node:assert/strict";
import { test } from "node:test";
import { criarChaveamento, registrarVencedora } from "./chaveamento.mjs";

const equipes = ["Equipe Ipê", "Equipe Cedro", "Equipe Jatobá", "Equipe Buriti"];

test("cruza 1º com 4º e 2º com 3º na ordem de classificação", () => {
  const fase = criarChaveamento(equipes);
  assert.deepEqual(fase.semifinal1.equipes, [equipes[0], equipes[3]]);
  assert.deepEqual(fase.semifinal2.equipes, [equipes[1], equipes[2]]);
  assert.deepEqual(fase.final.equipes, []);
});

test("exige quatro equipes com nomes distintos e não vazios", () => {
  assert.throws(() => criarChaveamento(equipes.slice(0, 3)), /quatro equipes/);
  assert.throws(() => criarChaveamento(["Ipê", " Ipê ", "Cedro", "Buriti"]), /nomes distintos/);
  assert.throws(() => criarChaveamento(["Ipê", " ", "Cedro", "Buriti"]), /nomes distintos/);
});

test("monta a final só após as duas semifinais, mesmo com a segunda encerrada primeiro", () => {
  const inicio = criarChaveamento(equipes);
  const parcial = registrarVencedora(inicio, "semifinal2", equipes[2]);
  assert.equal(inicio.semifinal2.vencedora, null);
  assert.deepEqual(parcial.final.equipes, []);
  assert.throws(() => registrarVencedora(parcial, "final", equipes[2]), /duas equipes/);

  const fase = registrarVencedora(parcial, "semifinal1", equipes[0]);
  assert.deepEqual(fase.final.equipes, [equipes[0], equipes[2]]);
});

test("recusa partida desconhecida, equipe de outro confronto e resultado duplicado", () => {
  const inicio = criarChaveamento(equipes);
  assert.throws(() => registrarVencedora(inicio, "terceiro-lugar", equipes[0]), /desconhecida/);
  assert.throws(() => registrarVencedora(inicio, "semifinal1", equipes[1]), /equipe da partida/);

  const parcial = registrarVencedora(inicio, "semifinal1", equipes[0]);
  assert.throws(() => registrarVencedora(parcial, "semifinal1", equipes[3]), /já foi registrado/);
  assert.equal(parcial.semifinal1.vencedora, equipes[0]);
});

test("registra a campeã entre as finalistas e preserva o estado anterior", () => {
  const inicio = criarChaveamento(equipes);
  const parcial = registrarVencedora(inicio, "semifinal1", equipes[0]);
  const fase = registrarVencedora(parcial, "semifinal2", equipes[2]);
  assert.throws(() => registrarVencedora(fase, "final", equipes[1]), /equipe da partida/);

  const encerrada = registrarVencedora(fase, "final", equipes[2]);
  assert.equal(encerrada.final.vencedora, equipes[2]);
  assert.equal(fase.final.vencedora, null);
});
