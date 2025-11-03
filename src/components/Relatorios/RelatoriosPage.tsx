import React, { useEffect, useState } from 'react';
import * as api from '../../services/mockApi';
import type { Aeronave, Relatorio } from '../../services/api';
import HeaderRelatorios from './HeaderRelatorios';
import RelatorioTable from './RelatorioTable';
import GenerateRelatorioModal from './GenerateRelatorioModal';


const RelatoriosPage: React.FC = () => {
  const [aeronaves, setAeronaves] = useState<Aeronave[]>([]);
  const [relatorios, setRelatorios] = useState<Relatorio[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedCodigo, setSelectedCodigo] = useState('');
  const [cliente, setCliente] = useState('');
  const [dataEntrega, setDataEntrega] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const a = await api.getAeronaves();
      setAeronaves(a);

      const stored = await api.getRelatorios();
      if (stored && stored.length > 0) {
        setRelatorios(stored);
      } else {
        const sampleA = a.find(x => x.codigo === '123');
        if (sampleA) {
          const sample: Relatorio = {
            aeronaveCodigo: '123',
            aeronaveModelo: sampleA.modelo,
            cliente: 'Rafaela Martins Gava',
            dataEntrega: '2025-11-28',
            arquivo: 'relatorio_123.txt',
            message: 'RELATÓRIO FINAL DE ENTREGA DE AERONAVE (protótipo)'
          };
          const saved = await api.saveRelatorio(sample);
          setRelatorios([saved]);
        }
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setError('');
    try {
      if (!selectedCodigo || !cliente || !dataEntrega) {
        setError('Preencha todos os campos');
        return;
      }
      const res = await api.gerarRelatorio(selectedCodigo, cliente, dataEntrega);
      const aeronave = aeronaves.find(a => a.codigo === selectedCodigo);
      const item: Relatorio = {
        aeronaveCodigo: selectedCodigo,
        aeronaveModelo: aeronave?.modelo,
        cliente,
        dataEntrega,
        arquivo: res.arquivo,
        message: res.message
      };
      const saved = await api.saveRelatorio(item);
      setRelatorios(prev => [saved, ...prev]);
      setSuccess('Relatório gerado com sucesso (protótipo)');
      setShowModal(false);
      setCliente('');
      setDataEntrega('');
      setSelectedCodigo('');
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleDownload = (item: Relatorio) => {
    const content = item.message || `Relatório: ${item.arquivo}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.arquivo || `relatorio.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>Carregando...</div>;

  return (
    <div>
      <HeaderRelatorios onGenerate={() => setShowModal(true)} />

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <RelatorioTable relatorios={relatorios} onDownload={handleDownload} />

      {showModal && (
        <GenerateRelatorioModal
          aeronaves={aeronaves}
          selectedCodigo={selectedCodigo}
          setSelectedCodigo={setSelectedCodigo}
          cliente={cliente}
          setCliente={setCliente}
          dataEntrega={dataEntrega}
          setDataEntrega={setDataEntrega}
          onClose={() => setShowModal(false)}
          onGenerate={handleGenerate}
        />
      )}
    </div>
  );
};

export default RelatoriosPage;
