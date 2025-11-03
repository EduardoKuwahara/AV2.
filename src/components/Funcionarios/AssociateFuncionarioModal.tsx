import React, { useEffect, useState } from 'react';
import type { Funcionario } from '../../services/api';
import * as api from '../../services/mockApi';

type Props = {
  funcionario: Funcionario;
  onClose: () => void;
  onAssociated: () => void; 
};

const AssociateFuncionarioModal: React.FC<Props> = ({ funcionario, onClose, onAssociated }) => {
  const [etapas, setEtapas] = useState<string[]>([]);
  const [selectedEtapa, setSelectedEtapa] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getEtapas();
        const nomes = data.map((e) => e.nome);
        setEtapas(nomes);
        if (nomes.length > 0) setSelectedEtapa(nomes[0]);
      } catch (err: any) {
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleAssociate = async () => {
    if (!selectedEtapa) return;
    setError('');
    try {
      await api.associateFuncionarioToEtapa(selectedEtapa, funcionario.id);
      onAssociated();
      onClose();
    } catch (err: any) {
      setError(err.message || String(err));
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Associar funcionário</h3>
        <p>Funcionário: <strong>{funcionario.nome}</strong></p>

        {loading ? (
          <div>Carregando etapas...</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {error && <div className="alert alert-error">{error}</div>}
            <label>Etapa</label>
            <select value={selectedEtapa} onChange={(e) => setSelectedEtapa(e.target.value)}>
              {etapas.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        )}

        <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleAssociate} disabled={loading || etapas.length === 0}>Associar</button>
        </div>
      </div>
    </div>
  );
};

export default AssociateFuncionarioModal;
 
