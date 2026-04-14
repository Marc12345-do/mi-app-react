import { useEffect, useState } from "react";

function App() {
  const [mensaje, setMensaje] = useState("Cargando...");

  useEffect(() => {
    fetch("https://tqkxurx4ve.execute-api.us-east-1.amazonaws.com/prod/prod")
      .then(res => res.text())
      .then(data => setMensaje(data))
      .catch(() => setMensaje("Error"));
  }, []);

  return (
    <div>
      <h1>{mensaje}</h1>
    </div>
  );
}

export default App;