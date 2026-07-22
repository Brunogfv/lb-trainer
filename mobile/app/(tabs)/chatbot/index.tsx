import { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useAskChatbot } from '@/hooks/useChatbot';
import { useClients } from '@/hooks/useClients';
import { Picker } from '@/components/ui/Picker';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
}

const quickQuestions = [
  'O que tenho hoje?',
  'Resumo do meu plano',
  'Meu progresso',
  'Dica de treino',
];

export default function ChatbotScreen() {
  const [selectedClientId, setSelectedClientId] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Olá! Selecione um aluno e pergunte sobre treino, progresso ou peça dicas!' },
  ]);
  const [input, setInput] = useState('');
  const { data: clientsData } = useClients(0, 200);
  const { mutate: askChatbot, isPending } = useAskChatbot();

  const clients = clientsData?.data?.content || [];
  const flatListRef = useRef<FlatList>(null);

  function handleSend(question: string) {
    if (!question.trim() || !selectedClientId) return;

    setMessages((prev) => [...prev, { role: 'user', content: question }]);
    setInput('');

    askChatbot(
      { clientId: selectedClientId, question },
      {
        onSuccess: (response) => {
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: response.data.data.message,
              suggestions: response.data.data.suggestions,
            },
          ]);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: 'Desculpe, ocorreu um erro. Tente novamente.' },
          ]);
        },
      }
    );
  }

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageRow, item.role === 'user' && styles.userRow]}>
      <View style={[styles.messageBubble, item.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.messageText, item.role === 'user' && styles.userText]}>{item.content}</Text>
        {item.suggestions?.map((s, i) => (
          <Pressable key={i} onPress={() => handleSend(s)} style={styles.suggestion}>
            <Text style={styles.suggestionText}>{s}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <View style={styles.clientPicker}>
        <Picker
          placeholder="Selecione um aluno"
          options={clients.map((c: any) => ({ label: c.name, value: c.id }))}
          selectedValue={selectedClientId}
          onSelect={(value) => {
            setSelectedClientId(value);
            setMessages([
              { role: 'assistant', content: 'Olá! Como posso ajudar? Pergunte sobre treino, progresso ou peça dicas!' },
            ]);
          }}
        />
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        renderItem={renderMessage}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        ListFooterComponent={
          <View style={styles.quickContainer}>
            <Text style={styles.quickTitle}>Perguntas Rápidas</Text>
            <View style={styles.quickRow}>
              {quickQuestions.map((q, i) => (
                <Pressable
                  key={i}
                  onPress={() => handleSend(q)}
                  disabled={!selectedClientId}
                  style={[styles.quickButton, !selectedClientId && styles.quickButtonDisabled]}
                >
                  <Text style={[styles.quickButtonText, !selectedClientId && styles.quickButtonTextDisabled]}>
                    {q}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder={selectedClientId ? 'Digite sua pergunta...' : 'Selecione um aluno'}
          placeholderTextColor={colors.textSecondary}
          editable={!!selectedClientId && !isPending}
        />
        <Pressable
          onPress={() => handleSend(input)}
          disabled={!selectedClientId || isPending || !input.trim()}
          style={[styles.sendButton, (!selectedClientId || isPending || !input.trim()) && styles.sendButtonDisabled]}
        >
          {isPending ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.sendText}>Enviar</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  clientPicker: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  messageList: { padding: spacing.md, paddingBottom: spacing.xl },
  messageRow: { marginBottom: spacing.md },
  userRow: { alignItems: 'flex-end' },
  messageBubble: { maxWidth: '85%', borderRadius: 16, padding: spacing.md },
  userBubble: { backgroundColor: colors.accent, borderBottomRightRadius: 4 },
  assistantBubble: { backgroundColor: colors.surface, borderBottomLeftRadius: 4 },
  messageText: { fontSize: 15, color: colors.text, lineHeight: 20 },
  userText: { color: '#fff' },
  suggestion: { marginTop: spacing.sm, paddingVertical: spacing.xs, paddingHorizontal: spacing.sm, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignSelf: 'flex-start' },
  suggestionText: { fontSize: 13, color: colors.accent },
  quickContainer: { marginTop: spacing.lg },
  quickTitle: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  quickButton: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  quickButtonDisabled: { opacity: 0.5 },
  quickButtonText: { fontSize: 13, color: colors.text },
  quickButtonTextDisabled: { color: colors.textSecondary },
  inputContainer: { flexDirection: 'row', padding: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background, gap: spacing.sm },
  input: { flex: 1, backgroundColor: colors.surface, borderRadius: 24, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, fontSize: 15, color: colors.text, borderWidth: 1, borderColor: colors.border },
  sendButton: { backgroundColor: colors.accent, borderRadius: 24, paddingHorizontal: spacing.lg, justifyContent: 'center', alignItems: 'center' },
  sendButtonDisabled: { opacity: 0.5 },
  sendText: { color: '#fff', fontWeight: '600', fontSize: 15 },
});
