import PostForm from "../components/PostForm";
import { createPost } from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Page = styled.div`
  max-width: 850px;
  margin: auto;
  padding: 50px 22px;
  h1 { color: #0f172a; }
`;

export default function CreatePost() {
  const { token } = useAuth();
  const navigate = useNavigate();

  async function submit(data) {
    await createPost(data, token);
    navigate("/admin");
  }

  return (
    <Page>
      <h1>Nova postagem</h1>
      <PostForm onSubmit={submit} submitLabel="Publicar post" />
    </Page>
  );
}