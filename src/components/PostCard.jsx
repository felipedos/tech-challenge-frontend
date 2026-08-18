import { Link } from "react-router-dom";
import { ArrowRight, User } from "lucide-react";
import styled from "styled-components";

const Card = styled.article`
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 5px 18px rgba(15, 23, 42, 0.05);
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.28rem;
  color: #0f172a;
`;

const Description = styled.p`
  color: #64748b;
  line-height: 1.65;
  margin: 0;
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: #475569;
  font-size: 0.9rem;
`;

const Read = styled(Link)`
  color: #2563eb;
  text-decoration: none;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
`;

function excerpt(text = "") {
  return text.length > 150 ? `${text.slice(0, 150)}...` : text;
}

export default function PostCard({ post }) {
  return (
    <Card>
      <Title>{post.titulo}</Title>
      <Meta><User size={16} /> {post.autor}</Meta>
      <Description>{excerpt(post.conteudo)}</Description>
      <Read to={`/post/${post._id}`}>
        Ler post <ArrowRight size={17} />
      </Read>
    </Card>
  );
}