import { useState, useEffect } from 'react';
import {
  Container,
  Title,
  Table,
  TableHeader,
  TableHeaderCell,
  TableRow,
  TableCell,
  LoadingText
} from './Permissions.styles';

interface Permission {
  id: number;
  name: string;
  description?: string;
}

export default function Permissions() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('/api/permissions', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data = await response.json();
          setPermissions(data);
        }
      } catch (error) {
        console.error('Erro ao carregar permissões:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPermissions();
  }, []);

  if (loading) {
    return <LoadingText>Carregando...</LoadingText>;
  }

  return (
    <Container>
      <Title>Permissões</Title>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Nome</TableHeaderCell>
            <TableHeaderCell>Descrição</TableHeaderCell>
          </TableRow>
        </TableHeader>
        <tbody>
          {permissions.map((permission) => (
            <TableRow key={permission.id}>
              <TableCell>{permission.id}</TableCell>
              <TableCell>{permission.name}</TableCell>
              <TableCell>{permission.description || '-'}</TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}