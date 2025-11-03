
import { Aeronave, Peca, Etapa, Funcionario, Teste, User } from '../services/api';


export function verifyPassword(senha: string, storedHash: string, salt: string): boolean {
  const simplePasswords: { [key: string]: string } = {
    'admin': '123',
    'Rafazelda': '123'
  };
  
  return true; 
}

export const mockFuncionarios: Funcionario[] = [
  {
    id: 'F1',
    nome: 'Admin Teste',
    telefone: '0000-0000',
    endereco: 'Rua Teste, 1',
    usuario: 'admin',
    nivelPermissao: 'ADMINISTRADOR'
  },
  {
    id: '002',
    nome: 'Rafaela Martins Gava',
    telefone: '12981374802',
    endereco: 'Rua da Flores',
    usuario: 'Rafazelda',
    nivelPermissao: 'ADMINISTRADOR'
  },
  {
    id: 'F003',
    nome: 'João Engenheiro',
    telefone: '11987654321',
    endereco: 'Av. Engenharia, 100',
    usuario: 'engenheiro',
    nivelPermissao: 'ENGENHEIRO'
  },
  {
    id: 'F004',
    nome: 'Maria Operadora',
    telefone: '11912345678',
    endereco: 'Rua Operação, 50',
    usuario: 'operador',
    nivelPermissao: 'OPERADOR'
  }
];

export const mockPecas: Peca[] = [
  {
    nome: 'Parafuso X',
    tipo: 'NACIONAL',
    fornecedor: 'Fornecedor B',
    status: 'EM_PRODUCAO'
  },
  {
    nome: 'Peça Chave',
    tipo: 'IMPORTADA',
    fornecedor: 'Chaves Chavosas',
    status: 'EM_PRODUCAO'
  },
  {
    nome: 'Asa Direita',
    tipo: 'NACIONAL',
    fornecedor: 'AeroParts Brasil',
    status: 'PRONTA'
  },
  {
    nome: 'Motor Turbofan',
    tipo: 'IMPORTADA',
    fornecedor: 'Global Engines',
    status: 'EM_TRANSPORTE'
  }
  ,
  {
    nome: 'Motor',
    tipo: 'NACIONAL',
    fornecedor: 'Embraer',
    status: 'PRONTA'
  }
];


export const mockEtapas: Etapa[] = [
  {
    nome: 'Montagem Inicial',
    prazo: '2025-12-31',
    status: 'PENDENTE',
    funcionarios: [mockFuncionarios[0]]
  },
  {
    nome: 'Testes de Integração',
    prazo: '2026-01-15',
    status: 'EM_ANDAMENTO',
    funcionarios: [mockFuncionarios[2]]
  },
  {
    nome: 'Revisão Final',
    prazo: '2026-02-01',
    status: 'PENDENTE',
    funcionarios: []
  }
];

export const mockTestes: Teste[] = [
  {
    tipo: 'ELETRICO',
    resultado: 'APROVADO'
  },
  {
    tipo: 'HIDRAULICO',
    resultado: 'APROVADO'
  },
  {
    tipo: 'AERODINAMICO',
    resultado: 'APROVADO'
  }
];

export const mockAeronaves: Aeronave[] = [
  {
    codigo: 'A001',
    modelo: 'Modelo Teste',
    tipo: 'COMERCIAL',
    capacidade: 150,
    alcance: 5000,
    pecas: [mockPecas[0], mockPecas[1]],
    etapas: [mockEtapas[0]],
    testes: [mockTestes[0]]
  },
  {
    codigo: 'A002',
    modelo: 'Jato Executivo',
    tipo: 'COMERCIAL',
    capacidade: 12,
    alcance: 6000,
    pecas: [mockPecas[2]],
    etapas: [mockEtapas[1]],
    testes: [mockTestes[1], mockTestes[2]]
  },
  {
    codigo: 'M001',
    modelo: 'Caça de Combate',
    tipo: 'MILITAR',
    capacidade: 2,
    alcance: 3500,
    pecas: [mockPecas[3]],
    etapas: [mockEtapas[2]],
    testes: [mockTestes[2]]
  }
  ,
  {
    codigo: '123',
    modelo: 'De Papel',
    tipo: 'COMERCIAL',
    capacidade: 20,
    alcance: 100,
    pecas: [ mockPecas.find(p => p.nome === 'Motor') || { nome: 'Motor', tipo: 'NACIONAL', fornecedor: 'Embraer', status: 'PRONTA' } ],
    etapas: [],
    testes: [mockTestes[0]]
  }
];

export let mockUsers: { [usuario: string]: { senha: string; user: User } } = {
  'admin': {
    senha: '123',
    user: {
      id: 'F1',
      nome: 'Admin Teste',
      nivelPermissao: 'ADMINISTRADOR'
    }
  },
  'Rafazelda': {
    senha: '123',
    user: {
      id: '002',
      nome: 'Rafaela Martins Gava',
      nivelPermissao: 'ADMINISTRADOR'
    }
  },
  'engenheiro': {
    senha: '123',
    user: {
      id: 'F003',
      nome: 'João Engenheiro',
      nivelPermissao: 'ENGENHEIRO'
    }
  },
  'operador': {
    senha: '123',
    user: {
      id: 'F004',
      nome: 'Maria Operadora',
      nivelPermissao: 'OPERADOR'
    }
  }
};

