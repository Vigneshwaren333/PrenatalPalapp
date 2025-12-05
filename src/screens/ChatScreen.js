import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { palette } from '../theme/colors';
import ScreenWrapper from '../components/ScreenWrapper';
import { config } from '../config/api';

const ChatScreen = () => {
  // Get API key from config
  const groqApiKey = config.groq.apiKey;
  const GROQ_MODEL = config.groq.model;
  const GROQ_API_URL = config.groq.apiUrl;
  
  console.log('[ChatScreen] Groq API Key loaded:', groqApiKey ? 'Yes (length: ' + groqApiKey.length + ')' : 'No');
  console.log('[ChatScreen] Model:', GROQ_MODEL);
  console.log('[ChatScreen] API URL:', GROQ_API_URL);
  
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hi! I\'m your prenatal health assistant. Ask me anything about pregnancy, nutrition, health, or wellness. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
    {
      id: '1.5',
      text: '⚠️ Medical Disclaimer: This AI assistant provides general information only and is not a substitute for professional medical advice. Always consult with your healthcare provider or doctor before making any medical decisions or changes to your prenatal care.',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef(null);

  const scrollToBottom = () => {
    flatListRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      if (!groqApiKey) {
        throw new Error('Groq API key not configured. Please add EXPO_PUBLIC_GROQ_API_KEY to .env.local');
      }

      console.log(`[Groq Chat] Using model: ${GROQ_MODEL}`);
      console.log(`[Groq Chat] API endpoint: ${GROQ_API_URL}`);
      console.log(`[Groq Chat] API Key configured: ${groqApiKey ? 'Yes' : 'No'}`);

      const requestBody = {
        model: GROQ_MODEL,
        messages: [
          {
            role: 'system',
            content:
              'You are a helpful prenatal health assistant. Provide accurate, safe, and supportive information about pregnancy, nutrition, wellness, and health. IMPORTANT: Always remind users that this is general information only and they MUST consult with their healthcare provider or doctor for medical concerns, diagnosis, or treatment decisions. Keep responses concise and helpful.',
          },
          { role: 'user', content: inputText },
        ],
        max_tokens: 500,
        temperature: 0.7,
      };

      console.log('[Groq Chat] Sending request:', JSON.stringify(requestBody, null, 2));

      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${groqApiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      console.log(`[Groq Chat] Response status: ${response.status}`);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Could not parse error response' }));
        console.warn('[Groq Chat] API Error:', errorData);
        throw new Error(`Groq API Error ${response.status}: ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      console.log('[Groq Chat] Response data:', data);

      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: data.choices?.[0]?.message?.content || 'Sorry, I couldn\'t process that. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('[Groq Chat] Error:', error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: error?.message || 'Sorry, I encountered an error. Please check your API key and try again.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }) => (
    <View style={[styles.messageWrapper, { justifyContent: item.sender === 'user' ? 'flex-end' : 'flex-start' }]}>
      <View
        style={[
          styles.messageBubble,
          {
            backgroundColor: item.sender === 'user' ? palette.primary : '#f0f0f0',
            borderBottomRightRadius: item.sender === 'user' ? 0 : 16,
            borderBottomLeftRadius: item.sender === 'user' ? 16 : 0,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 1,
          },
        ]}
      >
        <Text style={[styles.messageText, { color: item.sender === 'user' ? '#fff' : palette.text }]}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.heading}>Prenatal Assistant</Text>
          <Text style={styles.subheading}>Ask me anything about pregnancy & wellness</Text>
        </View>

        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          scrollEnabled={true}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask a question..."
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
            editable={!loading}
            placeholderTextColor={palette.subtext}
          />
          <TouchableOpacity
            style={[styles.sendButton, loading && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={loading || !inputText.trim()}
          >
            <Ionicons name={loading ? 'time-outline' : 'send'} size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.cream,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.text,
  },
  subheading: {
    fontSize: 13,
    color: palette.subtext,
    marginTop: 4,
  },
  messageList: {
    padding: 16,
    gap: 12,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  messageBubble: {
    maxWidth: '85%',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    paddingBottom: 20,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: palette.border,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: palette.text,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: palette.primary,
    borderRadius: 12,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});

export default ChatScreen;
