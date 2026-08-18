import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import styled from "styled-components";
import { getPosts, searchPosts } from "../api/api";
import PostCard from "../components/PostCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

const Page = styled.div`
  max-width: 1180px;
  margin: auto;
  padding: 54px 22px;
`;

const Hero = styled.section`
  text-align: center;
  margin-bottom: 35px;

  h1 {
    font-size: clamp(2rem, 5vw, 3.4rem);
    margin: 0 0 12px;
    color: #0f172a;
  }

  p {
    color: #64748b;
    max-width: 650px;
    margin: auto;
    line-height: 1.6;
  }
`;

const SearchBox = styled.form`
  max-width: 680px;
  margin: 28px auto 0;
  display: flex;
  gap: 8px;
  background: white;
  padding: 7px;
  border: 1px solid #dbe3ef;
  border-radius: 13px;
  box-shadow: 0 8px 25px rgba(15, 23, 42, 0.06);

  input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    padding: 12px;
    font-size: 1rem;
  }

  button {
    border: 0;
    border-radius: 9px;
    background: #2563eb;
    color: white;
    padding: 0 18px;
    cursor: pointer;
    font-weight: 700;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 900px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 620px) { grid-template-columns: 1fr; }
`;

const Count = styled.p`
  color: #64748b;
  margin: 0 0 16px;
`;

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [term, setTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadPosts(search = "") {
    try {
      setLoading(true);
      setError("");
      const data = search.trim()
        ? await searchPosts(search.trim())
        : await getPosts("aluno123");
      setPosts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Não foi possível carregar os posts.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPosts(); }, []);

  function handleSearch(event) {
    event.preventDefault();
    loadPosts(term);
  }

  return (
    <Page>
      <Hero>
        <h1>Conhecimento em movimento</h1>
        <p>Leia, pesquise e compartilhe conteúdos da nossa plataforma de blogging.</p>

        <SearchBox onSubmit={handleSearch}>
          <Search size={20} style={{ margin: "12px 0 0 10px", color: "#64748b" }} />
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Buscar posts por palavra-chave..."
          />
          <button type="submit">Buscar</button>
        </SearchBox>
      </Hero>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      {!loading && <Count>{posts.length} post(s) encontrado(s)</Count>}

      {loading ? <Loading /> : (
        posts.length ? (
          <Grid>{posts.map(post => <PostCard key={post._id} post={post} />)}</Grid>
        ) : (
          <Loading>Nenhum post encontrado.</Loading>
        )
      )}
    </Page>
  );
}