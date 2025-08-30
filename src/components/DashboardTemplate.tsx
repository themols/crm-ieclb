import { useState, ReactNode } from 'react';
import Sidebar from './Sidebar';
import { DashboardContainer, MainContent, Header, PageTitle } from './DashboardTemplate.styles';

interface DashboardTemplateProps {
  children: ReactNode;
}

export default function DashboardTemplate({ children }: DashboardTemplateProps) {
  const [activeTab, setActiveTab] = useState('cadastros');
  const [activeSubTab, setActiveSubTab] = useState('cidades');

  return (
    <DashboardContainer>
      <Sidebar 
        activeTab={activeTab}
        activeSubTab={activeSubTab}
        setActiveTab={setActiveTab}
        setActiveSubTab={setActiveSubTab}
      />
      
      <MainContent>
        <Header>
          <PageTitle>
            {activeTab === 'cadastros' && activeSubTab ? activeSubTab : activeTab}
          </PageTitle>
        </Header>
        
        {children}
      </MainContent>
    </DashboardContainer>
  );
}