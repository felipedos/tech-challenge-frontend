import { useEffect, useState } from "react";
import styled from "styled-components";

const Form = styled.form`
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 8px 25px rgba(15,23,42,.05);

  label { display: block; font-weight: 700; color: #334155; margin: 18px 0 7px; }
  label:first-child { margin-top: 0; }

  input, textarea {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    padding: 12px;
    font: inherit;
    outline: none;
  }

  input:focus, textarea:focus { border-color: #2563eb; }
  textarea { min-height: 260px; resize: vertical; }

  button {
    margin-top: 22px;
    border: 0;
    border-radius: 9px;
    background: #2563eb;
    color: white;
    padding: 13px 20px;
    font-weight: 800;
    cursor: pointer;
  }

  button:disabled { opacity: .6; cursor: not-allowed; }
`;

export default function PostForm({ initialData = {}, onSubmit, submitLabel }) {
  const [form, setForm] = useState({ titulo: "", conteudo: "", autor: "", ...initialData });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm({ titulo: "", conteudo: "", autor: "", ...initialData });
  }, [initialData.titulo, initialData.conteudo, initialData.autor]);

  function change(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.titulo.trim() || !form.conteudo.trim() || !form.autor.trim()) {
      setError("Preencha título, conteúdo e autor.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      await onSubmit({
        titulo: form.titulo.trim(),
        conteudo: form.conteudo.trim(),
        autor: form.autor.trim()
      });
    } catch (err) {
      setError(err.response?.data?.message || "Não foi possível salvar a postagem.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Form onSubmit={submit}>
      <label htmlFor="titulo">Título</label>
      <input id="titulo" name="titulo" value={form.titulo} onChange={change} />

      <label htmlFor="autor">Autor</label>
      <input id="autor" name="autor" value={form.autor} onChange={change} />

      <label htmlFor="conteudo">Conteúdo</label>
      <textarea id="conteudo" name="conteudo" value={form.conteudo} onChange={change} />

      {error && <p style={{ color: "#b91c1c" }}>{error}</p>}
      <button disabled={saving}>{saving ? "Salvando..." : submitLabel}</button>
    </Form>
  );
}