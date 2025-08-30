import { useState } from 'react';
import DashboardTemplate from './components/DashboardTemplate';
import StatsCards from './components/StatsCards';
import Permissions from './Permissions';
import Users from './Users';
import {
  ContentGrid,
  ChartCard,
  ChartTitle,
  ChartPlaceholder,
  ActivityCard,
  ActivityTitle,
  ActivityItem
} from './Dashboard.styles';

export default function Dashboard() {
  const [activeSubTab, setActiveSubTab] = useState('cidades');

  const activities = [
    'Project Alpha completed',
    'New task assigned',
    'Meeting scheduled',
    'Report generated'
  ];

  const renderContent = () => {
    if (activeSubTab === 'permissões') {
      return <Permissions />;
    }
    if (activeSubTab === 'usuários') {
      return <Users />;
    }
    
    return (
      <>
        <StatsCards />
        <ContentGrid>
          <ChartCard>
            <ChartTitle>Project Progress</ChartTitle>
            <ChartPlaceholder>
              Chart Area
            </ChartPlaceholder>
          </ChartCard>
          <ActivityCard>
            <ActivityTitle>Recent Activity</ActivityTitle>
            <div>
              {activities.map((activity, index) => (
                <ActivityItem key={index} $isLast={index === activities.length - 1}>
                  {activity}
                </ActivityItem>
              ))}
            </div>
          </ActivityCard>
        </ContentGrid>
      </>
    );
  };

  return (
    <DashboardTemplate>
      {renderContent()}
    </DashboardTemplate>
  );
}