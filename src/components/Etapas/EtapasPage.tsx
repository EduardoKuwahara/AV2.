import React, { useEffect, useState } from 'react';
import * as api from '../../services/mockApi';
import type { Etapa } from '../../services/api';
import HeaderEtapas from './HeaderEtapas';
import EtapaTable from './EtapaTable';
import AddEtapaModal from './AddEtapaModal';
import { showConfirm } from '../../utils/dialogs';

const EtapasPage: React.FC = () => {
  const [etapas, setEtapas] = useState<Etapa[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEtapa, setEditingEtapa] = useState<Etapa | null>(null);
  const [formData, setFormData] = useState({ nome: '', prazo: '', status: 'PENDENTE' });
  const [showAssociateModal, setShowAssociateModal] = useState(false);
  const [selectedEtapaName, setSelectedEtapaName] = useState<string>('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const data = await api.getEtapas();
      setEtapas(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (editingEtapa) {
        await api.updateEtapa(editingEtapa.nome, formData);
        setSuccess('Etapa atualizada com sucesso!');
      } else {
        await api.createEtapa(formData);
        setSuccess('Etapa criada com sucesso!');
      }
      setShowModal(false);
      setEditingEtapa(null);
      setFormData({ nome: '', prazo: '', status: 'PENDENTE' });
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleEdit = (etapa: Etapa) => {
    setEditingEtapa(etapa);
    setFormData({ nome: etapa.nome, prazo: etapa.prazo, status: etapa.status });
    setShowModal(true);
  };

  const handleAssociate = (nomeEtapa: string) => {
    setSelectedEtapaName(nomeEtapa);
    setShowAssociateModal(true);
  };

  const handleAssociateSuccess = () => {
    setSuccess('Funcionário associado à etapa com sucesso!');
    setShowAssociateModal(false);
    setSelectedEtapaName('');
    loadData();
  };

  const handleDelete = async (nome: string) => {
    setError('');
    if (!showConfirm(`Confirma exclusão da etapa "${nome}"?`)) return;
    try {
      await api.deleteEtapa(nome);
      setSuccess('Etapa excluída com sucesso!');
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { label: string; class: string } } = {
      'PENDENTE': { label: 'Pendente', class: 'status-pending' },
      'EM_ANDAMENTO': { label: 'Em Andamento', class: 'status-maintenance' },
      'CONCLUIDA': { label: 'Concluída', class: 'status-ready' }
    };
    return statusMap[status] || { label: status, class: 'status-pending' };
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>Carregando...</div>;

  return (
    <div>
      <HeaderEtapas onAdd={() => { setEditingEtapa(null); setFormData({ nome: '', prazo: '', status: 'PENDENTE' }); setShowModal(true); }} />

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <EtapaTable
        etapas={etapas}
        onEdit={handleEdit}
        onEditAssociate={handleAssociate}
        onDelete={handleDelete}
        getStatusBadge={getStatusBadge}
      />

      {showModal && (
        <AddEtapaModal
          editingEtapa={editingEtapa}
          formData={formData}
          setFormData={setFormData}
          onClose={() => { setShowModal(false); setEditingEtapa(null); }}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default EtapasPage;
