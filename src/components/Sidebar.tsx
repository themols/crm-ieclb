import { useState } from 'react';
import {
  SidebarContainer,
  SidebarHeader,
  Title,
  LogoutButton,
  Nav,
  MenuItem,
  MenuIcon,
  SubMenuContainer,
  SubMenuItem
} from './Sidebar.styles';

interface SidebarProps {
  activeTab: string;
  activeSubTab: string;
  setActiveTab: (tab: string) => void;
  setActiveSubTab: (subTab: string) => void;
}

export default function Sidebar({ activeTab, activeSubTab, setActiveTab, setActiveSubTab }: SidebarProps) {
  const [openMenus, setOpenMenus] = useState<string[]>(['cadastros']);

  const toggleMenu = (tab: string) => {
    const hasSubmenu = tab === 'cadastros' || tab === 'configurações';
    
    if (!hasSubmenu) {
      setActiveTab(tab);
      return;
    }

    if (openMenus.includes(tab)) {
      setOpenMenus(openMenus.filter(menu => menu !== tab));
    } else {
      setOpenMenus([...openMenus, tab]);
      setActiveTab(tab);
      if (tab === 'cadastros') setActiveSubTab('cidades');
      if (tab === 'configurações') setActiveSubTab('permissões');
    }
  };

  return (
    <SidebarContainer>
      <SidebarHeader>
        <Title>CRM Sistema</Title>
        <LogoutButton
          onClick={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('auth');
            window.location.reload();
          }}
        >
          Logout
        </LogoutButton>
      </SidebarHeader>
      
      <Nav>
        {/* Cadastros */}
        <div>
          <MenuItem
            $active={activeTab === 'cadastros'}
            onClick={() => toggleMenu('cadastros')}
          >
            Cadastros
            <MenuIcon $open={openMenus.includes('cadastros')}>{'>'}</MenuIcon>
          </MenuItem>
          <SubMenuContainer $open={openMenus.includes('cadastros')}>
            {['cidades', 'endereços', 'estados', 'pessoa'].map(item => (
              <SubMenuItem
                key={item}
                $active={activeSubTab === item}
                onClick={() => setActiveSubTab(item)}
              >
                {item}
              </SubMenuItem>
            ))}
          </SubMenuContainer>
        </div>

        {/* Relatórios */}
        <MenuItem
          $active={activeTab === 'relatórios'}
          onClick={() => toggleMenu('relatórios')}
        >
          Relatórios
        </MenuItem>

        {/* Configurações */}
        <div>
          <MenuItem
            $active={activeTab === 'configurações'}
            onClick={() => toggleMenu('configurações')}
          >
            Configurações
            <MenuIcon $open={openMenus.includes('configurações')}>{'>'}</MenuIcon>
          </MenuItem>
          <SubMenuContainer $open={openMenus.includes('configurações')}>
            {['permissões', 'papéis', 'usuários'].map(item => (
              <SubMenuItem
                key={item}
                $active={activeSubTab === item}
                onClick={() => setActiveSubTab(item)}
              >
                {item}
              </SubMenuItem>
            ))}
          </SubMenuContainer>
        </div>
      </Nav>
    </SidebarContainer>
  );
}