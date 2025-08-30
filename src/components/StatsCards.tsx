import { StatsContainer, StatCard, StatTitle, StatValue } from './StatsCards.styles';

export default function StatsCards() {
  const stats = [
    { title: 'Total Projects', value: '24', color: '#007bff' },
    { title: 'Active Tasks', value: '156', color: '#28a745' },
    { title: 'Completed', value: '89%', color: '#17a2b8' },
    { title: 'Revenue', value: '$45,280', color: '#ffc107' }
  ];

  return (
    <StatsContainer>
      {stats.map((stat, index) => (
        <StatCard key={index} $borderColor={stat.color}>
          <StatTitle>{stat.title}</StatTitle>
          <StatValue>{stat.value}</StatValue>
        </StatCard>
      ))}
    </StatsContainer>
  );
}