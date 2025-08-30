import styled from 'styled-components';

export const SidebarContainer = styled.div`
  width: 250px;
  background-color: #fff;
  box-shadow: 2px 0 4px rgba(0,0,0,0.1);
  position: fixed;
  height: 100vh;
  overflow-y: auto;
`;

export const SidebarHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid #eee;
`;

export const Title = styled.h2`
  margin: 0 0 15px 0;
  color: #333;
`;

export const LogoutButton = styled.button`
  width: 100%;
  padding: 8px 16px;
  background-color: #dc3545;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background-color: #c82333;
  }
`;

export const Nav = styled.nav`
  padding: 20px 0;
`;

export const MenuItem = styled.div<{ $active?: boolean }>`
  padding: 12px 20px;
  cursor: pointer;
  background-color: ${props => props.$active ? '#007bff' : 'transparent'};
  color: ${props => props.$active ? '#fff' : '#666'};
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  &:hover {
    background-color: ${props => props.$active ? '#007bff' : '#f8f9fa'};
  }
`;

export const MenuIcon = styled.span<{ $open?: boolean }>`
  transform: ${props => props.$open ? 'rotate(90deg)' : 'rotate(0deg)'};
  transition: transform 0.3s ease;
`;

export const SubMenuContainer = styled.div<{ $open?: boolean }>`
  max-height: ${props => props.$open ? '200px' : '0'};
  overflow: hidden;
  transition: max-height 0.3s ease;
`;

export const SubMenuItem = styled.div<{ $active?: boolean }>`
  padding: 8px 20px 8px 40px;
  cursor: pointer;
  background-color: ${props => props.$active ? '#0056b3' : 'transparent'};
  color: ${props => props.$active ? '#fff' : '#888'};
  font-size: 14px;
  text-transform: capitalize;
  
  &:hover {
    background-color: ${props => props.$active ? '#0056b3' : '#f8f9fa'};
  }
`;