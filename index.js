const prompt = require("prompt-sync")()

const listaMedicamentos = ["paracetamol", "vitaminaC", "ibuprofeno"]
const tomando = []

const horarios = {
paracetamol: "08:00",
vitaminaC: "14:00",
ibuprofeno: "20:00"
}

const horariosTomados = {}

const encontrarMedicamento = (entrada) =>
listaMedicamentos.find(i => i.toLowerCase() === entrada.toLowerCase())

const adicionarMedicamento = (entrada) => {
const medicamento = encontrarMedicamento(entrada)

if (!medicamento) {
console.log("Medicamento não reconhecido, tente de novo.")
} else if (tomando.includes(medicamento)) {
console.log("Você já registrou esse medicamento.")
} else {

const horario = prompt("Qual horário você tomou? (HH:MM): ").trim()

if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(horario)) {
console.log("Horário inválido. Use o formato HH:MM.")
return;
}

tomando.push(medicamento);
horariosTomados[medicamento] = horario

console.log(`${medicamento} registrado às ${horario}!`)
}
}

const coletarMedicamentos = () => {
console.log("Medicamentos possíveis:", listaMedicamentos.join(", "))
console.log("Digite um medicamento por vez. Digite 'fim' para terminar.\n")

let entrada
do {
entrada = prompt("Qual medicamento você tomou? ").trim()

if (entrada.toLowerCase() === "fim") break

adicionarMedicamento(entrada)

} while (entrada.toLowerCase() !== "fim")
}

const tomouMedicamento = (nome) => tomando.includes(nome)

const verificarMedicamentos = () => {
const paracetamol = tomouMedicamento("paracetamol")
const vitaminaC = tomouMedicamento("vitaminaC");
const ibuprofeno = tomouMedicamento("ibuprofeno")

console.log("\n--- Verificações ---")

// Paracetamol
if (paracetamol) {
console.log(`Paracetamol: tomado às ${horariosTomados.paracetamol}.`)
} else {
console.log(`Paracetamol: pendente. Horário previsto: ${horarios.paracetamol}.`)
}

// Vitamina C
if (vitaminaC) {
console.log(`Vitamina C: tomada às ${horariosTomados.vitaminaC}.`)
} else {
console.log(`Vitamina C: pendente. Horário previsto: ${horarios.vitaminaC}.`)
}

// Ibuprofeno
if (ibuprofeno) {
console.log(`Ibuprofeno: tomado às ${horariosTomados.ibuprofeno}.`)
} else {
console.log(`Ibuprofeno: pendente. Horário previsto: ${horarios.ibuprofeno}.`)
}

// Verificar medicamentos pendentes
if (paracetamol && vitaminaC && ibuprofeno) {
console.log("Todos os medicamentos foram registrados.")
} else {
console.log("Existe medicamento pendente.")


// Classificação final
console.log("\n--- Classificação final ---")

if (paracetamol && vitaminaC && ibuprofeno) {
console.log("Todos os registros foram realizados!")
} else if (paracetamol || vitaminaC || ibuprofeno) {
console.log("Cronograma parcialmente registrado.")
} else 
console.log("Nenhum medicamento foi registrado ainda.")
}

// Resumo
const resumo = `
--- CRONOGRAMA DE MEDICAMENTOS ---

Paracetamol: ${paracetamol}
Horário previsto: ${horarios.paracetamol}
Horário tomado: ${horariosTomados.paracetamol || "Não registrado"}

Vitamina C: ${vitaminaC}
Horário previsto: ${horarios.vitaminaC}
Horário tomado: ${horariosTomados.vitaminaC || "Não registrado"}

Ibuprofeno: ${ibuprofeno}
Horário previsto: ${horarios.ibuprofeno}
Horário tomado: ${horariosTomados.ibuprofeno || "Não registrado"}

Total de medicamentos registrados: ${tomando.length}

Medicamentos tomados: ${tomando.join(", ")}
`

console.log(resumo)
}

const main = () => {
coletarMedicamentos()
verificarMedicamentos()
};

main()

