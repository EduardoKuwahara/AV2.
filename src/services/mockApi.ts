
import {
  User,
  LoginResponse,
  Aeronave,
  Peca,
  Etapa,
  Funcionario,
  Teste,
  RelatorioResponse
} from './api';
import { Relatorio } from './api';
import {
  mockAeronaves,
  mockPecas,
  mockEtapas,
  mockFuncionarios,
  mockTestes
} from '../data/mockData';
import { mockUsers } from '../data/mockData';

const STORAGE_KEYS = {
  AERONAVES: 'aerocode_aeronaves',
  PECAS: 'aerocode_pecas',
  ETAPAS: 'aerocode_etapas',
  FUNCIONARIOS: 'aerocode_funcionarios',
  TESTES: 'aerocode_testes'
};

const RELATORIO_STORAGE = 'aerocode_relatorios';

function loadRelatorios(): Relatorio[] {
  try {
    const stored = localStorage.getItem(RELATORIO_STORAGE);
    if (stored) return JSON.parse(stored) as Relatorio[];
  } catch (e) {
    console.error('Erro ao carregar relatórios:', e);
  }
  return [];
}

function saveRelatorios(relatorios: Relatorio[]) {
  try {
    localStorage.setItem(RELATORIO_STORAGE, JSON.stringify(relatorios));
  } catch (e) {
    console.error('Erro ao salvar relatórios:', e);
  }
}

export async function getRelatorios(): Promise<Relatorio[]> {
  return loadRelatorios();
}

export async function saveRelatorio(rel: Relatorio): Promise<Relatorio> {
  const existing = loadRelatorios();
  const now = new Date().toISOString();
  const id = rel.id || `${rel.aeronaveCodigo}-${Date.now()}`;
  const toSave: Relatorio = {
    ...rel,
    id,
    criadoEm: rel.criadoEm || now,
  };
  const updated = [toSave, ...existing];
  saveRelatorios(updated);
  return toSave;
}

function loadFromStorage<T>(key: string, defaultValue: T[]): T[] {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error(`Erro ao carregar ${key}:`, e);
  }
  return defaultValue;
}

function saveToStorage<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Erro ao salvar ${key}:`, e);
  }
}

function initData() {
  if (!localStorage.getItem(STORAGE_KEYS.AERONAVES)) {
    saveToStorage(STORAGE_KEYS.AERONAVES, mockAeronaves);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PECAS)) {
    saveToStorage(STORAGE_KEYS.PECAS, mockPecas);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ETAPAS)) {
    saveToStorage(STORAGE_KEYS.ETAPAS, mockEtapas);
  }
  if (!localStorage.getItem(STORAGE_KEYS.FUNCIONARIOS)) {
    saveToStorage(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
  }
  if (!localStorage.getItem(STORAGE_KEYS.TESTES)) {
    saveToStorage(STORAGE_KEYS.TESTES, mockTestes);
  }
}


initData();


export async function login(usuario: string, senha: string): Promise<LoginResponse> {
  
  const userData = mockUsers[usuario];
  if (!userData || userData.senha !== senha) {
    throw new Error('Credenciais inválidas');
  }

  const token = userData.user.id;
  localStorage.setItem('token', token);
  
  return {
    token,
    usuario: userData.user
  };
}

export async function logout(): Promise<void> {
  localStorage.removeItem('token');
}

export async function getCurrentUser(): Promise<User> {
  
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Não autenticado');
  }

  const funcionarios = loadFromStorage<Funcionario>(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
  const funcionario = funcionarios.find(f => f.id === token);
  
  if (!funcionario) {
    throw new Error('Usuário não encontrado');
  }

  return {
    id: funcionario.id,
    nome: funcionario.nome,
    nivelPermissao: funcionario.nivelPermissao
  };
}


export async function getAeronaves(): Promise<Aeronave[]> {
  return loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
}

export async function getAeronave(codigo: string): Promise<Aeronave> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  const aeronave = aeronaves.find(a => a.codigo === codigo);
  if (!aeronave) {
    throw new Error('Aeronave não encontrada');
  }
  return aeronave;
}

export async function createAeronave(data: any): Promise<Aeronave> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  
  if (aeronaves.find(a => a.codigo === data.codigo)) {
    throw new Error('Já existe uma aeronave com este código');
  }

  const novaAeronave: Aeronave = {
    codigo: data.codigo,
    modelo: data.modelo,
    tipo: data.tipo,
    capacidade: data.capacidade,
    alcance: data.alcance,
    pecas: [],
    etapas: [],
    testes: []
  };

  aeronaves.push(novaAeronave);
  saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
  return novaAeronave;
}

export async function updateAeronave(codigo: string, data: any): Promise<Aeronave> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  const aeronave = aeronaves.find(a => a.codigo === codigo);
  
  if (!aeronave) {
    throw new Error('Aeronave não encontrada');
  }

  if (data.modelo) aeronave.modelo = data.modelo;
  if (data.tipo) aeronave.tipo = data.tipo;
  if (data.capacidade !== undefined) aeronave.capacidade = data.capacidade;
  if (data.alcance !== undefined) aeronave.alcance = data.alcance;

  saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
  return aeronave;
}

export async function associatePecaToAeronave(codigo: string, nomePeca: string): Promise<Aeronave> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  const pecas = loadFromStorage<Peca>(STORAGE_KEYS.PECAS, mockPecas);
  
  const aeronave = aeronaves.find(a => a.codigo === codigo);
  const peca = pecas.find(p => p.nome === nomePeca);

  if (!aeronave) throw new Error('Aeronave não encontrada');
  if (!peca) throw new Error('Peça não encontrada');
  if (aeronave.pecas.find(p => p.nome === peca.nome)) {
    throw new Error('Peça já associada');
  }

  aeronave.pecas.push(peca);
  saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
  return aeronave;
}

export async function associateEtapaToAeronave(codigo: string, nomeEtapa: string): Promise<Aeronave> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  const etapas = loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
  
  const aeronave = aeronaves.find(a => a.codigo === codigo);
  const etapa = etapas.find(e => e.nome === nomeEtapa);

  if (!aeronave) throw new Error('Aeronave não encontrada');
  if (!etapa) throw new Error('Etapa não encontrada');
  if (aeronave.etapas.find(e => e.nome === etapa.nome)) {
    throw new Error('Etapa já associada');
  }

  aeronave.etapas.push(etapa);
  saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
  return aeronave;
}

export async function associateTesteToAeronave(codigo: string, tipoTeste: string, resultado: string): Promise<Aeronave> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  
  const aeronave = aeronaves.find(a => a.codigo === codigo);
  if (!aeronave) throw new Error('Aeronave não encontrada');

  const teste: Teste = {
    tipo: tipoTeste,
    resultado: resultado
  };

  if (aeronave.testes.find(t => t.tipo === teste.tipo && t.resultado === teste.resultado)) {
    throw new Error('Teste já associado');
  }

  aeronave.testes.push(teste);
  saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
  return aeronave;
}

export async function gerarRelatorio(codigo: string, cliente: string, dataEntrega: string): Promise<RelatorioResponse> {
  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  const aeronave = aeronaves.find(a => a.codigo === codigo);
  
  if (!aeronave) {
    throw new Error('Aeronave não encontrada');
  }


  const nomeArquivo = `relatorio_${codigo}.txt`;
  
  return {
    message: 'Relatório gerado com sucesso (protótipo - não salvo em arquivo)',
    arquivo: nomeArquivo
  };
}



export async function getPecas(): Promise<Peca[]> {
  return loadFromStorage<Peca>(STORAGE_KEYS.PECAS, mockPecas);
}

export async function createPeca(data: any): Promise<Peca> {
  const pecas = loadFromStorage<Peca>(STORAGE_KEYS.PECAS, mockPecas);
  
  if (pecas.find(p => p.nome === data.nome)) {
    throw new Error('Já existe uma peça com este nome');
  }

  const novaPeca: Peca = {
    nome: data.nome,
    tipo: data.tipo,
    fornecedor: data.fornecedor,
    status: data.status || 'EM_PRODUCAO'
  };

  pecas.push(novaPeca);
  saveToStorage(STORAGE_KEYS.PECAS, pecas);
  return novaPeca;
}

export async function updatePeca(nome: string, data: any): Promise<Peca> {
  const pecas = loadFromStorage<Peca>(STORAGE_KEYS.PECAS, mockPecas);
  const peca = pecas.find(p => p.nome === nome);
  
  if (!peca) {
    throw new Error('Peça não encontrada');
  }

  if (data.tipo) peca.tipo = data.tipo;
  if (data.fornecedor) peca.fornecedor = data.fornecedor;
  if (data.status) peca.status = data.status;

  saveToStorage(STORAGE_KEYS.PECAS, pecas);
  return peca;
}

export async function deletePeca(nome: string): Promise<void> {
  const pecas = loadFromStorage<Peca>(STORAGE_KEYS.PECAS, mockPecas);
  const index = pecas.findIndex(p => p.nome === nome);
  if (index === -1) throw new Error('Peça não encontrada');
  pecas.splice(index, 1);
  saveToStorage(STORAGE_KEYS.PECAS, pecas);

  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  let changed = false;
  for (const a of aeronaves) {
    const before = a.pecas.length;
    a.pecas = a.pecas.filter(p => p.nome !== nome);
    if (a.pecas.length !== before) changed = true;
  }
  if (changed) saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
}


export async function getEtapas(): Promise<Etapa[]> {
  return loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
}

export async function createEtapa(data: any): Promise<Etapa> {
  const etapas = loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
  
  if (etapas.find(e => e.nome === data.nome)) {
    throw new Error('Já existe uma etapa com este nome');
  }

  const novaEtapa: Etapa = {
    nome: data.nome,
    prazo: data.prazo,
    status: data.status || 'PENDENTE',
    funcionarios: []
  };

  etapas.push(novaEtapa);
  saveToStorage(STORAGE_KEYS.ETAPAS, etapas);
  return novaEtapa;
}

export async function updateEtapa(nome: string, data: any): Promise<Etapa> {
  const etapas = loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
  const etapa = etapas.find(e => e.nome === nome);
  
  if (!etapa) {
    throw new Error('Etapa não encontrada');
  }

  if (data.prazo) etapa.prazo = data.prazo;
  if (data.status) etapa.status = data.status;

  saveToStorage(STORAGE_KEYS.ETAPAS, etapas);
  return etapa;
}

export async function deleteEtapa(nome: string): Promise<void> {
  const etapas = loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
  const index = etapas.findIndex(e => e.nome === nome);
  if (index === -1) throw new Error('Etapa não encontrada');
  etapas.splice(index, 1);
  saveToStorage(STORAGE_KEYS.ETAPAS, etapas);

  const aeronaves = loadFromStorage<Aeronave>(STORAGE_KEYS.AERONAVES, mockAeronaves);
  let changed = false;
  for (const a of aeronaves) {
    const before = a.etapas.length;
    a.etapas = a.etapas.filter(et => et.nome !== nome);
    if (a.etapas.length !== before) changed = true;
  }
  if (changed) saveToStorage(STORAGE_KEYS.AERONAVES, aeronaves);
}

export async function associateFuncionarioToEtapa(nomeEtapa: string, idFuncionario: string): Promise<Etapa> {
  const etapas = loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
  const funcionarios = loadFromStorage<Funcionario>(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
  
  const etapa = etapas.find(e => e.nome === nomeEtapa);
  const funcionario = funcionarios.find(f => f.id === idFuncionario);

  if (!etapa) throw new Error('Etapa não encontrada');
  if (!funcionario) throw new Error('Funcionário não encontrado');
  if (etapa.funcionarios.find(f => f.id === funcionario.id)) {
    throw new Error('Funcionário já associado');
  }

  etapa.funcionarios.push(funcionario);
  saveToStorage(STORAGE_KEYS.ETAPAS, etapas);
  return etapa;
}

export async function getFuncionarios(): Promise<Funcionario[]> {
  return loadFromStorage<Funcionario>(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
}

export async function createFuncionario(data: any): Promise<Funcionario> {
  const funcionarios = loadFromStorage<Funcionario>(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
  
  if (funcionarios.find(f => f.id === data.id)) {
    throw new Error('Já existe um funcionário com este ID');
  }
  if (funcionarios.find(f => f.usuario === data.usuario)) {
    throw new Error('Usuário já em uso');
  }

  const novoFuncionario: Funcionario = {
    id: data.id,
    nome: data.nome,
    telefone: data.telefone,
    endereco: data.endereco,
    usuario: data.usuario,
    nivelPermissao: data.nivelPermissao
  };

  funcionarios.push(novoFuncionario);
  saveToStorage(STORAGE_KEYS.FUNCIONARIOS, funcionarios);
  
  if (!mockUsers[data.usuario]) {
    mockUsers[data.usuario] = {
      senha: data.senha || '123',
      user: {
        id: data.id,
        nome: data.nome,
        nivelPermissao: data.nivelPermissao
      }
    };
  }

  return novoFuncionario;
}

export async function updateFuncionario(id: string, data: any): Promise<Funcionario> {
  const funcionarios = loadFromStorage<Funcionario>(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
  const funcionario = funcionarios.find(f => f.id === id);
  
  if (!funcionario) {
    throw new Error('Funcionário não encontrado');
  }

  if (data.nome) funcionario.nome = data.nome;
  if (data.telefone) funcionario.telefone = data.telefone;
  if (data.endereco) funcionario.endereco = data.endereco;
  if (data.usuario && data.usuario !== funcionario.usuario) {
    if (funcionarios.find(f => f.usuario === data.usuario && f.id !== funcionario.id)) {
      throw new Error('Usuário já em uso');
    }
    funcionario.usuario = data.usuario;
  }
  if (data.nivelPermissao) funcionario.nivelPermissao = data.nivelPermissao;

  saveToStorage(STORAGE_KEYS.FUNCIONARIOS, funcionarios);
  return funcionario;
}

export async function deleteFuncionario(id: string): Promise<void> {
  const funcionarios = loadFromStorage<Funcionario>(STORAGE_KEYS.FUNCIONARIOS, mockFuncionarios);
  const index = funcionarios.findIndex(f => f.id === id);
  if (index === -1) throw new Error('Funcionário não encontrado');
  const [removed] = funcionarios.splice(index, 1);
  saveToStorage(STORAGE_KEYS.FUNCIONARIOS, funcionarios);

  for (const key of Object.keys(mockUsers)) {
    if (mockUsers[key].user.id === removed.id) {
      delete mockUsers[key];
      break;
    }
  }
  const etapas = loadFromStorage<Etapa>(STORAGE_KEYS.ETAPAS, mockEtapas);
  let changed = false;
  for (const e of etapas) {
    const before = e.funcionarios.length;
    e.funcionarios = e.funcionarios.filter(f => f.id !== id);
    if (e.funcionarios.length !== before) changed = true;
  }
  if (changed) saveToStorage(STORAGE_KEYS.ETAPAS, etapas);
}

export async function getTestes(): Promise<Teste[]> {
  return loadFromStorage<Teste>(STORAGE_KEYS.TESTES, mockTestes);
}

export async function createTeste(data: any): Promise<Teste> {
  const testes = loadFromStorage<Teste>(STORAGE_KEYS.TESTES, mockTestes);

  const novoTeste: Teste = {
    tipo: data.tipo,
    resultado: data.resultado === 'APROVADO' ? 'APROVADO' : 'REPROVADO'
  };

  testes.push(novoTeste);
  saveToStorage(STORAGE_KEYS.TESTES, testes);
  return novoTeste;
}

export async function updateTeste(index: number, data: any): Promise<Teste> {
  const testes = loadFromStorage<Teste>(STORAGE_KEYS.TESTES, mockTestes);
  
  if (index < 0 || index >= testes.length) {
    throw new Error('Teste não encontrado');
  }

  const teste = testes[index];
  if (data.tipo) teste.tipo = data.tipo;
  if (data.resultado) {
    teste.resultado = data.resultado === 'APROVADO' ? 'APROVADO' : 'REPROVADO';
  }

  saveToStorage(STORAGE_KEYS.TESTES, testes);
  return teste;
}

export async function deleteTeste(index: number): Promise<void> {
  const testes = loadFromStorage<Teste>(STORAGE_KEYS.TESTES, mockTestes);
  if (index < 0 || index >= testes.length) throw new Error('Teste não encontrado');
  testes.splice(index, 1);
  saveToStorage(STORAGE_KEYS.TESTES, testes);
}

