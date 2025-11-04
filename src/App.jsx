import { useState } from 'react';

function App() {

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [dni, setDni] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (nombre.trim() === "" || apellido.trim() === "" || dni.trim() === "" || email.trim() === "") {
      alert("Completar todos los datos");
      return;
    }

    alert("Datos enviados");

    setNombre("");
    setApellido("");
    setDni("");
    setEmail("");
  };

  return (
    <div className="container mt-5">
      <header className="bg-secondary text-white p-3 rounded mb-4">
        <h1 className="text-center">Formulario</h1>
      </header>

      <main>
        <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm">
          
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">Nombre</label>
            <input 
              type="text" 
              id="nombre"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="apellido" className="form-label">Apellido</label>
            <input 
              type="text" 
              id="apellido"
              className="form-control"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="dni" className="form-label">DNI</label>
            <input 
              type="text" 
              id="dni"
              className="form-control"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              id="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Enviar
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;