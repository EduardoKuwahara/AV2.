const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export interface User {
  id: string;
  nome: string;
  nivelPermissao: string;
}

export interface Peca {
  nome: string;
  tipo: string;
  fornecedor: string;
  status: string;
}

export interface Funcionario {
  id: string;
  nome: string;
  telefone: string;
  endereco: string;
  usuario: string;
  nivelPermissao: string;
}

export interface Etapa {
  nome: string;
  prazo: string;
  status: string;
  funcionarios: Funcionario[];
}

export interface Teste {
  tipo: string;
  resultado: string;
}

export interface Aeronave {
  codigo: string;
  modelo: string;
  tipo: string;
  capacidade: number;
  alcance: number;
  pecas: Peca[];
  etapas: Etapa[];
  testes: Teste[];
}

export interface Relatorio {
  id?: string;
  aeronaveCodigo: string;
  aeronaveModelo?: string;
  cliente: string;
  dataEntrega: string;
  arquivo: string;
  message?: string;
  criadoEm?: string;
  geradoPor?: string;
}

export interface LoginResponse {
  token: string;
  usuario: User;
}

export interface RelatorioResponse {
  message: string;
  arquivo: string;
}

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
  };
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error.error || 'Erro ao processar requisição');
  }
  return response.json();
}

export async function login(usuario: string, senha: string): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, senha }),
  });
  return handleResponse<LoginResponse>(response);
}

export async function logout(): Promise<void> {
  await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
}

export async function getCurrentUser(): Promise<User> {
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<User>(response);
}

export async function getAeronaves(): Promise<Aeronave[]> {
  const response = await fetch(`${API_URL}/aeronaves`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Aeronave[]>(response);
}

export async function getAeronave(codigo: string): Promise<Aeronave> {
  const response = await fetch(`${API_URL}/aeronaves/${codigo}`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Aeronave>(response);
}

export async function createAeronave(data: any): Promise<Aeronave> {
  const response = await fetch(`${API_URL}/aeronaves`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Aeronave>(response);
}

export async function updateAeronave(codigo: string, data: any): Promise<Aeronave> {
  const response = await fetch(`${API_URL}/aeronaves/${codigo}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Aeronave>(response);
}

export async function associatePecaToAeronave(codigo: string, nomePeca: string): Promise<Aeronave> {
  const response = await fetch(`${API_URL}/aeronaves/${codigo}/pecas`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ nomePeca }),
  });
  return handleResponse<Aeronave>(response);
}

export async function associateEtapaToAeronave(codigo: string, nomeEtapa: string): Promise<Aeronave> {
  const response = await fetch(`${API_URL}/aeronaves/${codigo}/etapas`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ nomeEtapa }),
  });
  return handleResponse<Aeronave>(response);
}

export async function associateTesteToAeronave(codigo: string, tipoTeste: string, resultado: string): Promise<Aeronave> {
  const response = await fetch(`${API_URL}/aeronaves/${codigo}/testes`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ tipoTeste, resultado }),
  });
  return handleResponse<Aeronave>(response);
}

export async function gerarRelatorio(codigo: string, cliente: string, dataEntrega: string): Promise<RelatorioResponse> {
  const response = await fetch(`${API_URL}/aeronaves/${codigo}/relatorio`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ cliente, dataEntrega }),
  });
  return handleResponse<RelatorioResponse>(response);
}


export async function getPecas(): Promise<Peca[]> {
  const response = await fetch(`${API_URL}/pecas`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Peca[]>(response);
}

export async function createPeca(data: any): Promise<Peca> {
  const response = await fetch(`${API_URL}/pecas`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Peca>(response);
}

export async function updatePeca(nome: string, data: any): Promise<Peca> {
  const response = await fetch(`${API_URL}/pecas/${nome}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Peca>(response);
}

export async function getEtapas(): Promise<Etapa[]> {
  const response = await fetch(`${API_URL}/etapas`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Etapa[]>(response);
}

export async function createEtapa(data: any): Promise<Etapa> {
  const response = await fetch(`${API_URL}/etapas`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Etapa>(response);
}

export async function updateEtapa(nome: string, data: any): Promise<Etapa> {
  const response = await fetch(`${API_URL}/etapas/${nome}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Etapa>(response);
}

export async function associateFuncionarioToEtapa(nomeEtapa: string, idFuncionario: string): Promise<Etapa> {
  const response = await fetch(`${API_URL}/etapas/${nomeEtapa}/funcionarios`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ idFuncionario }),
  });
  return handleResponse<Etapa>(response);
}


export async function getFuncionarios(): Promise<Funcionario[]> {
  const response = await fetch(`${API_URL}/funcionarios`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Funcionario[]>(response);
}

export async function createFuncionario(data: any): Promise<Funcionario> {
  const response = await fetch(`${API_URL}/funcionarios`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Funcionario>(response);
}

export async function updateFuncionario(id: string, data: any): Promise<Funcionario> {
  const response = await fetch(`${API_URL}/funcionarios/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Funcionario>(response);
}

export async function getTestes(): Promise<Teste[]> {
  const response = await fetch(`${API_URL}/testes`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<Teste[]>(response);
}

export async function createTeste(data: any): Promise<Teste> {
  const response = await fetch(`${API_URL}/testes`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Teste>(response);
}

export async function updateTeste(index: number, data: any): Promise<Teste> {
  const response = await fetch(`${API_URL}/testes/${index}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<Teste>(response);
}

