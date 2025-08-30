import styled from 'styled-components';

export const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

export const StatCard = styled.div<{ $borderColor: string }>`
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  border-left: 4px solid ${props => props.$borderColor};
`;

export const StatTitle = styled.h3`
  margin: 0 0 10px 0;
  font-size: 14px;
  color: #666;
`;

export const StatValue = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #333;
`;