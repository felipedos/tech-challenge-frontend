import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import PostForm from "../components/PostForm";
import { getPost, updatePost } from "../api/api";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const Page = styled.div`
  max-width: 850px;
  margin: auto;
  padding: 50px 22px;
  h1 { color: #0f172a; }
`;

export default function EditPost() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getPost(id, token)
      .then(setPost)
      .catch(err => setError(err.response?.data?.message || "Não foi possível carregar o post."));
  }, [id, token]);

  async function submit(data) {
    await updatePost(id, data, token);
    navigate("/admin");
  }

  if (error) return <Page><ErrorMessage>{error}</ErrorMessage></Page>;
  if (!post) return <Loading />;

  return (
    <Page>
      <h1>Editar postagem</h1>
      <PostForm
        initialData={{
          titulo: post.titulo || "",
          conteudo: post.conteudo || "",
          autor: post.autor || ""
        }}
        onSubmit={submit}
        submitLabel="Salvar alterações"
      />
    </Page>
  );
}