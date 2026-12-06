import { criarChaveamento, registrarVencedora } from "./chaveamento.mjs";

let fase = criarChaveamento(["Equipe Ipê", "Equipe Cedro", "Equipe Jatobá", "Equipe Buriti"]);

console.log("Semifinal 1:", fase.semifinal1.equipes.join(" × "));
console.log("Semifinal 2:", fase.semifinal2.equipes.join(" × "));

fase = registrarVencedora(fase, "semifinal1", "Equipe Ipê");
fase = registrarVencedora(fase, "semifinal2", "Equipe Jatobá");
console.log("Final:", fase.final.equipes.join(" × "));

fase = registrarVencedora(fase, "final", "Equipe Jatobá");
console.log("Campeã:", fase.final.vencedora);
