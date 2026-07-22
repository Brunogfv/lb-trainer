import { useState, useRef, useEffect } from 'react'
import { Card, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { PageHeader } from '@/components/shared/PageHeader'
import { Select } from '@/components/ui/Select'
import { useClients } from '@/hooks/useClients'
import { useAskChatbot } from '@/hooks/useChatbot'
import { Send, Bot, User } from 'lucide-react'
import type { Client } from '@/types'

interface Message {
  role: 'user' | 'assistant'
  content: string
  suggestions?: string[]
}

const quickQuestions = [
  'O que tenho hoje?',
  'Resumo do meu plano',
  'Meu progresso',
  'Dica de treino',
]

export function Chatbot() {
  const [selectedClientId, setSelectedClientId] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Olá! Selecione um aluno acima e pergunte sobre treino, progresso ou peça dicas!' },
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { data: clientsData } = useClients({ size: 200 })
  const { mutate: askChatbot, isPending } = useAskChatbot()

  const clients: Client[] = clientsData?.data?.content || []

  const clientOptions = clients.map((c) => ({ value: c.id, label: c.name }))

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function handleSend(question: string) {
    if (!question.trim() || !selectedClientId) return

    setMessages((prev) => [...prev, { role: 'user', content: question }])
    setInput('')

    askChatbot(
      { clientId: selectedClientId, question },
      {
        onSuccess: (response) => {
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: response.data.message,
              suggestions: response.data.suggestions,
            },
          ])
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: 'Desculpe, ocorreu um erro. Tente novamente.' },
          ])
        },
      }
    )
  }

  return (
    <div>
      <PageHeader title="Assistente IA" />

      <div className="mb-6 max-w-xs">
        <Select
          label="Selecione um aluno"
          options={[{ value: '', label: 'Selecione...' }, ...clientOptions]}
          value={selectedClientId}
          onChange={(e) => {
            setSelectedClientId(e.target.value)
            setMessages([
              { role: 'assistant', content: 'Olá! Como posso ajudar? Pergunte sobre treino, progresso ou peça dicas!' },
            ])
          }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardBody className="p-0">
              <div className="h-[500px] overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-accent-600" />
                      </div>
                    )}
                    <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-1' : ''}`}>
                      <div
                        className={`rounded-lg px-4 py-2 text-sm ${
                          msg.role === 'user'
                            ? 'bg-accent-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        {msg.content}
                      </div>
                      {msg.suggestions && msg.suggestions.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {msg.suggestions.map((s, j) => (
                            <button
                              key={j}
                              onClick={() => handleSend(s)}
                              className="text-xs px-2 py-1 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-accent-300 transition-colors"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                        <User className="h-4 w-4 text-primary-600" />
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-gray-200 p-4">
                <form
                  onSubmit={(e) => { e.preventDefault(); handleSend(input) }}
                  className="flex gap-2"
                >
                  <div className="flex-1">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={selectedClientId ? 'Digite sua pergunta...' : 'Selecione um aluno primeiro'}
                      disabled={!selectedClientId || isPending}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={!selectedClientId || isPending || !input.trim()}
                    isLoading={isPending}
                    leftIcon={<Send className="h-4 w-4" />}
                  >
                    Enviar
                  </Button>
                </form>
              </div>
            </CardBody>
          </Card>
        </div>

        <div>
          <Card>
            <CardBody>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Perguntas Rápidas</h3>
              <div className="space-y-2">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    disabled={!selectedClientId}
                    className="w-full text-left text-sm px-3 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-accent-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
