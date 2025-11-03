import React from 'react';
import type { Etapa } from '../../services/api';

type Props = {
  etapas: Etapa[];
  onEdit?: (etapa: Etapa) => void;
  onEditAssociate?: (nome: string) => void;
  onDelete?: (nome: string) => void;
  getStatusBadge: (status: string) => { label: string; class: string };
};

const EtapaTable: React.FC<Props> = ({ etapas, getStatusBadge }) => {
  return (
    <div className="data-table">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Prazo</th>
            <th>Status</th>
            <th>Funcionários</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {etapas.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
                Nenhuma etapa cadastrada
              </td>
            </tr>
          ) : (
            etapas.map((e) => {
              const status = getStatusBadge(e.status);
              return (
                <tr key={e.nome}>
                  <td style={{ fontWeight: 500 }}>{e.nome}</td>
                  <td>{e.prazo}</td>
                  <td>
                    <span className={`status-badge ${status.class}`}>{status.label}</span>
                  </td>
                  <td>{e.funcionarios.length}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn action-btn-edit" title="Editar (ilustrativo)" aria-disabled>
                        <span className="action-btn-icon">✏️</span>
                      </button>
                       <button className="action-btn action-btn" title="Visualizar (ilustrativo)" aria-disabled>
                        <span className="action-btn-icon">👁️</span>
                      </button>
                      <button className="action-btn action-btn-edit" title="Associar (ilustrativo)" aria-disabled>
                        <span className="action-btn-icon">↔️</span>
                      </button>
                      <button className="action-btn action-btn-delete" title="Excluir (ilustrativo)" aria-disabled>
                        <span className="action-btn-icon">🗑️</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EtapaTable;
