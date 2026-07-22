import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/shared/PageHeader'
import { Select } from '@/components/ui/Select'
import { WeightChart } from '@/components/charts/WeightChart'
import { EmptyState } from '@/components/shared/EmptyState'
import { useClients } from '@/hooks/useClients'
import { useClientProgress, useProgressAnalysis } from '@/hooks/useProgress'
import { formatDate, formatWeight } from '@/utils/format'
import { TrendingUp, Lightbulb, Target } from 'lucide-react'
import type { Client } from '@/types'

export function ProgressTimeline() {
  const navigate = useNavigate()
  const [selectedClientId, setSelectedClientId] = useState('')

  const { data: clientsData } = useClients({ size: 200 })
  const { data: progressData } = useClientProgress(selectedClientId)
  const { data: analysisData } = useProgressAnalysis(selectedClientId)

  const clients: Client[] = clientsData?.data?.content || []
  const progress = progressData?.data?.content || []
  const analysis = analysisData?.data

  const clientOptions = clients.map((c: Client) => ({
    value: c.id,
    label: c.name,
  }))

  return (
    <div>
      <PageHeader title="Evolução dos Alunos" />

      <div className="mb-6 max-w-xs">
        <Select
          label="Selecione um aluno"
          options={[{ value: '', label: 'Selecione...' }, ...clientOptions]}
          value={selectedClientId}
          onChange={(e) => setSelectedClientId(e.target.value)}
          placeholder="Selecione um aluno"
        />
      </div>

      {!selectedClientId ? (
        <EmptyState
          icon={<TrendingUp className="h-12 w-12" />}
          title="Selecione um aluno"
          description="Escolha um aluno acima para visualizar a evolução do progresso."
        />
      ) : (
        <div className="space-y-6">
          <WeightChart data={progress} />

          {analysis && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-yellow-500" />
                  <h3 className="text-sm font-semibold text-gray-900">Análise de Progresso</h3>
                </div>
              </CardHeader>
              <CardBody>
                <p className="text-sm text-gray-700 mb-4">{analysis.summary}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {analysis.trends.weight && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Peso</p>
                      <p className="text-sm font-medium text-gray-900">{analysis.trends.weight}</p>
                    </div>
                  )}
                  {analysis.trends.measurements && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Medidas</p>
                      <p className="text-sm font-medium text-gray-900">{analysis.trends.measurements}</p>
                    </div>
                  )}
                  {analysis.trends.adherence && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-1">Adesão</p>
                      <p className="text-sm font-medium text-gray-900">{analysis.trends.adherence}</p>
                    </div>
                  )}
                </div>
                {analysis.recommendations.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Recomendações</p>
                    <ul className="space-y-1">
                      {analysis.recommendations.map((r, i) => (
                        <li key={i} className="text-sm text-gray-600 flex gap-2">
                          <Target className="h-4 w-4 text-accent-500 mt-0.5 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900">Histórico de Medidas</h3>
            </CardHeader>
            <CardBody>
              {progress.length === 0 ? (
                <EmptyState
                  icon={<TrendingUp className="h-8 w-8" />}
                  title="Nenhum registro encontrado"
                  description="Ainda não há registros de progresso para este aluno."
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Peso</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">BF%</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Peito</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cintura</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quadril</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Braço</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Coxa</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {progress.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">{formatDate(p.recordedAt)}</td>
                          <td className="px-4 py-3">{p.weight ? `${p.weight} kg` : '-'}</td>
                          <td className="px-4 py-3">{p.bodyFat ? `${p.bodyFat}%` : '-'}</td>
                          <td className="px-4 py-3">{p.chest ? `${p.chest} cm` : '-'}</td>
                          <td className="px-4 py-3">{p.waist ? `${p.waist} cm` : '-'}</td>
                          <td className="px-4 py-3">{p.hips ? `${p.hips} cm` : '-'}</td>
                          <td className="px-4 py-3">{p.arm ? `${p.arm} cm` : '-'}</td>
                          <td className="px-4 py-3">{p.thigh ? `${p.thigh} cm` : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  )
}
