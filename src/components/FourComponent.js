import React, { useEffect, useState } from "react";

export const FourComponent = ({ users = [], onUserDeleted }) => {
    const [message, setMessage] = useState("");

    const handleDelete = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;

        try {
            const res = await fetch(`http://localhost:3001/users/${id}`, { method: "DELETE" });
            if (res.ok) {
                setMessage("🗑️ Usuario eliminado correctamente.");
                if (onUserDeleted) onUserDeleted(); // 🔄 refresca la lista global
            } else setMessage("❌ Error al eliminar usuario.");
        } catch {
            setMessage("⚠️ No se pudo conectar con el servidor.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            {message && <p>{message}</p>}

            {users.length === 0 ? (
                <p>No hay usuarios.</p>
            ) : (
                <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
                    <thead>
                        <tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Acción</th></tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id}>
                                <td>{u.id}</td>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td><button onClick={() => handleDelete(u.id)}>Eliminar</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};
