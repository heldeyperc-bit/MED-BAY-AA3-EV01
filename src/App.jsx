import { useState } from 'react'
import './App.css'

function App() {
  // Estado que almacena temporalmente los datos del formulario.
  const [paciente, setPaciente] = useState({
    nombre: '',
    apellido: '',
    documento: '',
    edad: '',
    telefono: '',
  })

  // Identifica si se está modificando un paciente existente.
  const [pacienteEditandoId, setPacienteEditandoId] = useState(null)

  // Carga los pacientes almacenados previamente en el navegador.
  const [pacientes, setPacientes] = useState(() => {
    const pacientesGuardados = localStorage.getItem('pacientes')

    return pacientesGuardados
      ? JSON.parse(pacientesGuardados)
      : []
  })

  // Actualiza los datos del formulario mientras el usuario escribe.
  const manejarCambio = (evento) => {
    const { name, value } = evento.target

    setPaciente({
      ...paciente,
      [name]: value,
    })
  }

  // Guarda la lista de pacientes en el estado y en localStorage.
  const guardarPacientes = (listaPacientes) => {
    setPacientes(listaPacientes)

    localStorage.setItem(
      'pacientes',
      JSON.stringify(listaPacientes),
    )
  }

  // Registra un paciente nuevo o actualiza uno existente.
  const registrarPaciente = (evento) => {
    evento.preventDefault()

    if (pacienteEditandoId !== null) {
      const pacientesActualizados = pacientes.map((item) =>
        item.id === pacienteEditandoId
          ? {
              ...item,
              ...paciente,
            }
          : item,
      )

      guardarPacientes(pacientesActualizados)

      alert(`Paciente ${paciente.nombre} actualizado correctamente`)
    } else {
      const nuevoPaciente = {
        id: Date.now(),
        ...paciente,
      }

      const pacientesActualizados = [
        ...pacientes,
        nuevoPaciente,
      ]

      guardarPacientes(pacientesActualizados)

      alert(`Paciente ${paciente.nombre} registrado correctamente`)
    }

    limpiarFormulario()
  }

  // Carga los datos del paciente seleccionado en el formulario.
  const editarPaciente = (pacienteSeleccionado) => {
    setPaciente({
      nombre: pacienteSeleccionado.nombre,
      apellido: pacienteSeleccionado.apellido,
      documento: pacienteSeleccionado.documento,
      edad: pacienteSeleccionado.edad,
      telefono: pacienteSeleccionado.telefono,
    })

    setPacienteEditandoId(pacienteSeleccionado.id)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Elimina un paciente de la lista y de localStorage.
  const eliminarPaciente = (id) => {
    const pacientesActualizados = pacientes.filter(
      (item) => item.id !== id,
    )

    guardarPacientes(pacientesActualizados)

    // Si se elimina el paciente que estaba siendo editado,
    // también se limpia el formulario.
    if (pacienteEditandoId === id) {
      limpiarFormulario()
    }
  }

  // Limpia el formulario y finaliza el modo de edición.
  const limpiarFormulario = () => {
    setPaciente({
      nombre: '',
      apellido: '',
      documento: '',
      edad: '',
      telefono: '',
    })

    setPacienteEditandoId(null)
  }

  return (
    <main className="app">
      {/* Encabezado principal del módulo */}
      <header className="encabezado">
        <h1>MED-BAY</h1>
        <p>Sistema de Gestión Médica</p>
      </header>

      {/* Módulo de gestión de pacientes */}
      <section className="contenido">
        <h2>Gestión de Pacientes</h2>

        <p>
          Módulo desarrollado con React para registrar y administrar
          información de pacientes.
        </p>

        {/* Formulario para registrar o actualizar pacientes */}
        <form
          className="formulario-paciente"
          onSubmit={registrarPaciente}
        >
          <div className="campo">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              name="nombre"
              value={paciente.nombre}
              onChange={manejarCambio}
              placeholder="Ingrese el nombre"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="apellido">Apellido</label>
            <input
              id="apellido"
              type="text"
              name="apellido"
              value={paciente.apellido}
              onChange={manejarCambio}
              placeholder="Ingrese el apellido"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="documento">Documento</label>
            <input
              id="documento"
              type="text"
              name="documento"
              value={paciente.documento}
              onChange={manejarCambio}
              placeholder="Ingrese el documento"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="edad">Edad</label>
            <input
              id="edad"
              type="number"
              name="edad"
              value={paciente.edad}
              onChange={manejarCambio}
              placeholder="Ingrese la edad"
              min="1"
              max="120"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="telefono">Teléfono</label>
            <input
              id="telefono"
              type="text"
              name="telefono"
              value={paciente.telefono}
              onChange={manejarCambio}
              placeholder="Ingrese el teléfono"
              required
            />
          </div>

          <div className="acciones-formulario">
            <button type="submit">
              {pacienteEditandoId !== null
                ? 'Actualizar paciente'
                : 'Registrar paciente'}
            </button>

            {pacienteEditandoId !== null && (
              <button
                type="button"
                className="boton-cancelar"
                onClick={limpiarFormulario}
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>

        {/* Lista de pacientes registrados */}
        <section className="lista-pacientes">
          <h3>Pacientes registrados</h3>

          {pacientes.length === 0 ? (
            <p>No hay pacientes registrados.</p>
          ) : (
            pacientes.map((item) => (
              <article
                className="paciente"
                key={item.id}
              >
                <strong>
                  {item.nombre} {item.apellido}
                </strong>

                <p>Documento: {item.documento}</p>
                <p>Edad: {item.edad}</p>
                <p>Teléfono: {item.telefono}</p>

                <div className="acciones-paciente">
                  <button
                    type="button"
                    className="boton-editar"
                    onClick={() => editarPaciente(item)}
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    className="boton-eliminar"
                    onClick={() => eliminarPaciente(item.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  )
}

export default App