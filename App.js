import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'ultron',
      text: 'Ultron hazır. Cihaz içi model entegrasyonunu bağlayarak sohbete başlayabilirsin.',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(null);

  const generateReply = async (userPrompt) => {
    setIsGenerating(true);

    try {
      const replyText = `Mesajın alındı: "${userPrompt}". Yerel model fonksiyonunu bu alana bağladığında doğrudan cihaz üzerinden yanıt üretecek.`;

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-ai`,
          sender: 'ultron',
          text: replyText,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          sender: 'ultron',
          text: `Yanıt üretilirken bir hata oluştu: ${error.message}`,
        },
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed || isGenerating) return;

    const userMessage = {
      id: `${Date.now()}-user`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    generateReply(trimmed);
  };

  const renderItem = ({ item }) => {
    const isUser = item.sender === 'user';
    return (
      <View
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.ultronBubble,
        ]}
      >
        <Text style={styles.senderLabel}>
          {isUser ? 'Sen' : 'Ultron'}
        </Text>
        <Text style={styles.messageText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ultron</Text>
        <Text style={styles.headerSubtitle}>Yerel Yapay Zeka İstemcisi</Text>
      </View>

      {downloadProgress !== null && (
        <View style={styles.progressBar}>
          <Text style={styles.progressText}>
            Model indiriliyor: %{Math.round(downloadProgress * 100)}
          </Text>
        </View>
      )}

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.chatList}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inputRow}
      >
        <TextInput
          style={styles.input}
          placeholder="Bir mesaj yaz..."
          placeholderTextColor="#7b8794"
          value={inputText}
          onChangeText={setInputText}
          editable={!isGenerating}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={[styles.sendButton, isGenerating && styles.disabledButton]}
          onPress={handleSend}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <ActivityIndicator color="#ffffff" size="small" />
          ) : (
            <Text style={styles.sendButtonText}>Gönder</Text>
          )}
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  headerTitle: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 2,
  },
  progressBar: {
    backgroundColor: '#1e3a8a',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  progressText: {
    color: '#e0e7ff',
    fontSize: 13,
  },
  chatList: {
    padding: 16,
    gap: 12,
  },
  bubble: {
    maxWidth: '82%',
    padding: 12,
    borderRadius: 14,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#2563eb',
  },
  ultronBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#1e293b',
  },
  senderLabel: {
    color: '#cbd5e1',
    fontSize: 11,
    marginBottom: 4,
    fontWeight: '600',
  },
  messageText: {
    color: '#f8fafc',
    fontSize: 15,
    lineHeight: 21,
  },
  inputRow: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
    backgroundColor: '#0f172a',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
});
