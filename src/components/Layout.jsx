import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, LogIn, LogOut, Plus, Settings } from "lucide-react";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(15, 23, 42, 0.94);
  backdrop-filter: blur(12px);
  color: white;
`;

const Nav = styled.nav`
  max-width: 1180px;
  margin: auto;
  min-height: 72px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
`;

const Brand = styled(Link)`
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
  font-weight: 800;
`;

const Links = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const NavItem = styled(NavLink)`
  color: #cbd5e1;
  text-decoration: none;
  padding: 9px 12px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.92rem;

  &:hover, &.active {
    background: #1e293b;
    color: white;
  }
`;

const Logout = styled.button`
  border: 0;
  color: #cbd5e1;
  background: transparent;
  padding: 9px 12px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;

  &:hover { background: #1e293b; color: white; }
`;

const Main = styled.main`
  min-height: calc(100vh - 72px);
`;

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Header>
        <Nav>
          <Brand to="/">
            <BookOpen size={25} />
            TechBlog
          </Brand>

          <Links>
            <NavItem to="/">Posts</NavItem>
            {isAuthenticated && (
              <>
                <NavItem to="/criar"><Plus size={16} /> Novo post</NavItem>
                <NavItem to="/admin"><Settings size={16} /> Administração</NavItem>
                <Logout onClick={() => { logout(); navigate("/"); }}>
                  <LogOut size={16} /> Sair
                </Logout>
              </>
            )}
            {!isAuthenticated && (
              <NavItem to="/login"><LogIn size={16} /> Login</NavItem>
            )}
          </Links>
        </Nav>
      </Header>

      <Main>
        <Outlet />
      </Main>
    </>
  );
}