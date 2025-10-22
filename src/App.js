import logo from "./logo.svg";
import "./App.css";
import React, { useEffect, useState } from "react";
import { FirstComponent } from "./components/FirstComponent";
import { SecondComponent } from "./components/SecondComponent";
import { ThreeComponent } from "./components/ThreeComponent";
import { FourComponent } from "./components/FourComponent";

function App() {
  const [activeTab, setActiveTab] = useState("create");
  const [users, setUsers] = useState([]);

  // 🔄 Cargar usuarios desde backend
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3001/users");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔘 Renderiza el componente según la pestaña activa
  const renderComponent = () => {
    switch (activeTab) {
      case "create":
        return <FirstComponent onUserCreated={fetchUsers} />;
      case "read":
        return <SecondComponent users={users} />;
      case "update":
        return <ThreeComponent users={users} onUserUpdated={fetchUsers} />;
      case "delete":
        return <FourComponent users={users} onUserDeleted={fetchUsers} />;
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>CRUD usuario</h1>

        {/* 🧭 Navegación */}
        <div className="tab-buttons">
          <button
            onClick={() => setActiveTab("create")}
            className={activeTab === "create" ? "active" : ""}
          >
            ➕ Crear
          </button>
          <button
            onClick={() => setActiveTab("read")}
            className={activeTab === "read" ? "active" : ""}
          >
            📄 Leer
          </button>
          <button
            onClick={() => setActiveTab("update")}
            className={activeTab === "update" ? "active" : ""}
          >
            ✏️ Actualizar
          </button>
          <button
            onClick={() => setActiveTab("delete")}
            className={activeTab === "delete" ? "active" : ""}
          >
            🗑️ Eliminar
          </button>
        </div>

        {/* 💡 Render dinámico */}
        <div>{renderComponent()}</div>
      </header>
    </div>
  );
}

export default App;
