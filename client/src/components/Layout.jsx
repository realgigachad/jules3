import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styled from 'styled-components';

const Navbar = styled.nav`
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background-color: var(--secondary-color);
  color: var(--text-color);
  border-bottom: 2px solid var(--primary-color);
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const StyledLink = styled(Link)`
  color: var(--text-color);
  text-decoration: none;
  font-weight: bold;
  &:hover {
    color: var(--primary-color);
  }
`;

const UserStats = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const MainContent = styled.main`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  background-color: var(--bg-color);
  color: var(--text-color);
  min-height: 100vh;
`;

const Layout = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar>
        <div style={{fontWeight: 'bold', fontSize: '1.2rem'}}>MorseLingo</div>
        <NavLinks>
          <StyledLink to="/">Learn</StyledLink>
          <StyledLink to="/practice">Practice</StyledLink>
          <StyledLink to="/store">Store</StyledLink>
          <StyledLink to="/profile">Profile</StyledLink>
        </NavLinks>
        <UserStats>
          {user ? (
            <>
              <span>XP: {user.xp}</span>
              <span>🪙 {user.currency}</span>
              <span>{user.username}</span>
            </>
          ) : (
            <StyledLink to="/login">Login</StyledLink>
          )}
        </UserStats>
      </Navbar>
      <MainContent>
        <Outlet />
      </MainContent>
    </>
  );
};

export default Layout;
