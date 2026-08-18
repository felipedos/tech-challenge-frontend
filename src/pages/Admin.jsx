import { useEffect, useState } from "react";
import { Edit3, Trash2, Plus, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { deletePost, getPosts } from "../api/api";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const Page = styled.div`
  max-width: 1180px;
  margin: auto;
  padding: 50px 22px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  margin-bottom: 24px;

  h1 { margin: 0; color: #0f172a; }
  @media (max-width: 600px) { align-items: flex-start; flex-direction: column; }
`;

const NewButton = styled(Link)`
  background: #2563eb;
  color: white;
  text-decoration: none;
  padding: 11px 15px;
  border-radius: 9px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 7px;
`;

const TableWrap = styled.div`
  overflow-x: auto;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;

  th, td { padding: 16px; text-align: left; border-bottom: 1px solid #e2e8f0; }
  th { background: #f8fafc; color: #475569; font-size: .9rem; }
  td { color: #334155; }
`;

const Action = styled(Link)`
  color: #2563eb;
  margin-right: 12px;
`;

const Delete = styled.button`
  border: 0;
  background: transparent;
  color: #dc2626;
  cursor: pointer;
`;

export default function Admin() {
  const { token } = useAuth();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try {
      setError("");
      setPosts(await getPosts(token));
    } catch (err) {
      setError(err.response?.data?.message || "Não foi possível carregar os posts.");
    }
  }

  useEffect(() => { load(); }, [token]);

  async function remove(id) {
    if (!window.confirm("Tem certeza que deseja excluir esta postagem?")) return;

    try {
      await deletePost(id, token);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Não foi possível excluir a postagem.");
    }
  }

  if (!posts) return <Loading />;

  return (
    <Page>
      <Header>
        <h1>Administração</h1>
        <NewButton to="/criar"><Plus size={18} /> Nova postagem</NewButton>
      </Header>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <TableWrap>
        <Table>
          <thead>
            <tr><th>Título</th><th>Autor</th><th>Ações</th></tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post._id}>
                <td>{post.titulo}</td>
                <td>{post.autor}</td>
                <td>
                  <Action to={`/post/${post._id}`} title="Visualizar"><Eye size={18} /></Action>
                  <Action to={`/editar/${post._id}`} title="Editar"><Edit3 size={18} /></Action>
                  <Delete onClick={() => remove(post._id)} title="Excluir"><Trash2 size={18} /></Delete>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrap>
    </Page>
  );
}