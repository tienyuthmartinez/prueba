import React, { useState } from "react";

export const FirstComponent = ({ onUserCreated }) => {
    const [form, setForm] = useState({ name: "", email: "", phone: "" });
    const [status, setStatus] = useState("");

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("");

        try {
            const response = await fetch("http://localhost:3001/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (response.ok) {
                setStatus("✅ Usuario agregado correctamente.");
                setForm({ name: "", email: "", phone: "" });
                if (onUserCreated) onUserCreated();
            } else {
                setStatus("❌ Error al agregar usuario.");
            }
        } catch {
            setStatus("⚠️ No se pudo conectar con el servidor.");
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Nombre"
                    value={form.name}
                    onChange={handleChange}
                    required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Correo"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="phone"
                    placeholder="Teléfono"
                    value={form.phone}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Guardar</button>
            </form>

            {status && (
                <p className={
                    status.includes("✅") ? "success" :
                        status.includes("❌") ? "error" : "info"
                }>
                    {status}
                </p>
            )}
        </div>
    );
};
