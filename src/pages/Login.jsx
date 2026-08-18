import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";

const Page = styled.div`
  min-height: calc(100vh - 72px);
  display: grid;
  place-items: center;
  padding: 25px;
`;

const Card = styled.form`
  width: min(430px, 100%);
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: 35px;
  box-shadow: 0 12px 35px rgba(15,23,42,.08);

  h1 { margin-top: 0; color: #0f172a; }
  p { color: #64748b; line-height: 1.5; }

  label { display: block; font-weight: 700; margin: 20px 0 7px; }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 13px;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    outline: none;
  }

  button {
    width: 100%;
    margin-top: 22px;
    padding: 13px;
    border: 0;
    border-radius: 9px;
    background: #2563eb;
    color: white;
    font-weight: 800;
    cursor: pointer;
  }

  .error { color: #b91c1c; margin-top: 14px; }
`;

export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function submit(e) {
    e.preventDefault();
    if (login(password)) {
      navigate(location.state?.from || "/admin", { replace: true });
    } else {
      setError("Senha inválida.");
    }
  }

  return (
    <Page>
      <Card onSubmit={submit}>
        <LockKeyhole size={34} />
        <h1>Área do professor</h1>
        <p>Entre para criar, editar e administrar postagens.</p>

        <label htmlFor="password">Senha</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Digite a senha"
          autoComplete="current-password"
        />

        {error && <div className="error">{error}</div>}
        <button type="submit">Entrar</button>
      </Card>
    </Page>
  );
}