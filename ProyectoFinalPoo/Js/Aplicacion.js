const CLAVE_STORAGE = "pacientes_sala_hospital";
let sala = new SalaHospital(5);
cargarDesdeStorage();

function guardarEnStorage() {
    let lista = sala.getPacientes();
    let datos = [];

    for (let i = 0; i < lista.length; i++) {
        let p = lista[i];
        if (p instanceof PacienteExterno) {
            datos.push({
                tipo: "externo",
                expediente: p.getExpediente(),
                nombre: p.getNombre(),
                dias: p.getDias(),
                tarifa: p.getTarifa()
            });
        } else {
            datos.push({
                tipo: "hospitalizado",
                expediente: p.getExpediente(),
                nombre: p.getNombre(),
                dias: p.getDias(),
                costoDia: p.getCostoDia(),
                insumos: p.getInsumos()
            });
        }
    }

    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(datos));
}

function cargarDesdeStorage() {
    let raw = localStorage.getItem(CLAVE_STORAGE);
    if (!raw) { return; }

    let datos = JSON.parse(raw);
    for (let i = 0; i < datos.length; i++) {
        let d = datos[i];
        if (d.tipo == "externo") {
            sala.agregar(new PacienteExterno(d.expediente, d.nombre, d.dias, d.tarifa));
        } else {
            sala.agregar(new PacienteHospitalizado(d.expediente, d.nombre, d.dias, d.costoDia, d.insumos));
        }
    }
}

function registrar() {
    try {
        let tipo = document.getElementById("tipo").value;
        let exp = document.getElementById("exp").value;
        let nom = document.getElementById("nom").value;
        let dias = document.getElementById("dias").value;
        let paciente;

        if (tipo == "externo") {
            let tarifa = document.getElementById("tarifa").value;
            paciente = new PacienteExterno(exp, nom, dias, tarifa);
            console.log(paciente);
        } else {
            let costo = document.getElementById("costo").value;
            let insumos = document.getElementById("insumos").value;
            paciente = new PacienteHospitalizado(exp, nom, dias, costo, insumos);
        }

        sala.agregar(paciente);
        guardarEnStorage();
        alert("Registrado");
    } catch (e) {
        alert("Error: " + e.message);
    }
}

function verLista() {
    let caja = document.getElementById("lista");
    let pacientes = sala.getPacientes();
    let texto = "";

    for (let i = 0; i < pacientes.length; i++) {
        let p = pacientes[i];
        let c = p.calcularCostoTotal();
        texto += p.getNombre() + " - $" + c.total.toFixed(2) + "<br>";
    }

    caja.innerHTML = texto;
}

function verReporte() {
    document.getElementById("reporte").innerText = sala.reporte();
}