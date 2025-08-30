import styled from 'styled-components';

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
`;

export const ChartCard = styled.div`
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

export const ChartTitle = styled.h3`
  margin: 0 0 20px 0;
`;

export const ChartPlaceholder = styled.div`
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f9fa;
  border-radius: 4px;
  color: #666;
`;

export const ActivityCard = styled.div`
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

export const ActivityTitle = styled.h3`
  margin: 0 0 20px 0;
`;

export const ActivityItem = styled.div<{ $isLast?: boolean }>`
  padding: 10px 0;
  border-bottom: ${props => props.$isLast ? 'none' : '1px solid #eee'};
  font-size: 14px;
  color: #666;
`;