import React, { useEffect, useState } from "react";

export const ThreeComponent = ({ users = [], onUserUpdated }) => {
    const [selectedId, setSelectedId] = useState("");
    const [form, setForm] = useState({ name: "", email: "", phone: "" });
    const [message, setMessage] = useState("");

    const handleSelect = (e) => {
        const id = e.target.value;
        setSelectedId(id);
        const user = users.find((u) => u.id === parseInt(id));
        if (user) setForm({ name: user.name, email: user.email, phone: user.phone });
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!selectedId) return;
        try {
            const res = await fetch(`http://localhost:3001/users/${selectedId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setMessage("✅ Usuario actualizado correctamente.");
                if (onUserUpdated) onUserUpdated(); // 🔄 refresca la lista global
            } else setMessage("❌ Error al actualizar usuario.");
        } catch {
            setMessage("⚠️ No se pudo conectar con el servidor.");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <select onChange={handleSelect} value={selectedId}>
                <option value="">-- Selecciona un usuario --</option>
                {users.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                ))}
            </select>

            {selectedId && (
                <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
                    <input name="name" value={form.name} onChange={handleChange} />
                    <input name="email" value={form.email} onChange={handleChange} />
                    <input name="phone" value={form.phone} onChange={handleChange} />
                    <button type="submit">Actualizar</button>
                </form>
            )}

            {message && <p>{message}</p>}
        </div>
    );
};
