import { useEffect, useState } from "react";
import { ArrowLeft, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import { getPost } from "../api/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const Page = styled.div`
  max-width: 850px;
  margin: auto;
  padding: 54px 22px;
`;

const Back = styled(Link)`
  color: #2563eb;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 28px;
  font-weight: 700;
`;

const Article = styled.article`
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  padding: clamp(24px, 5vw, 52px);
  box-shadow: 0 10px 30px rgba(15, 23, 42, .06);

  h1 {
    margin: 0 0 14px;
    color: #0f172a;
    font-size: clamp(2rem, 5vw, 3.2rem);
  }

  .author {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #64748b;
    margin-bottom: 35px;
  }

  .content {
    color: #334155;
    white-space: pre-wrap;
    line-height: 1.9;
    font-size: 1.08rem;
  }
`;

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getPost(id)
      .then(setPost)
      .catch(err => setError(err.response?.data?.message || "Post não encontrado."));
  }, [id]);

  if (error) return <Page><ErrorMessage>{error}</ErrorMessage></Page>;
  if (!post) return <Loading />;

  return (
    <Page>
      <Back to="/"><ArrowLeft size={18} /> Voltar para posts</Back>
      <Article>
        <h1>{post.titulo}</h1>
        <div className="author"><User size={18} /> {post.autor}</div>
        <div className="content">{post.conteudo}</div>
      </Article>
    </Page>
  );
}