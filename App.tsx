import React, { useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Screen = 'home' | 'quiz' | 'results';
type Question = {
  title: string;
  answers: [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

const QUESTIONS: Question[] = [
  {
    title: 'À quoi sert React Native ?',
    answers: [
      'Créer des applications mobiles',
      'Gérer uniquement des bases SQL',
      'Créer seulement des fichiers PDF',
      'Remplacer Windows',
    ],
    correctIndex: 0,
    explanation: 'React Native permet de développer des applications mobiles avec React et JavaScript ou TypeScript.',
  },
  {
    title: 'Quel langage ajoute des types à JavaScript ?',
    answers: ['HTML', 'SQL', 'TypeScript', 'CSS'],
    correctIndex: 2,
    explanation: 'TypeScript ajoute notamment des vérifications de types au code JavaScript.',
  },
  {
    title: 'Quel outil simplifie le démarrage d’un projet React Native ?',
    answers: ['Excel', 'Expo', 'Photoshop', 'MySQL'],
    correctIndex: 1,
    explanation: 'Expo fournit des outils pour créer et tester plus facilement une application React Native.',
  },
  {
    title: 'À quoi sert un commit Git ?',
    answers: [
      'Formater un téléphone',
      'Installer un pilote graphique',
      'Écouter un fichier MP3',
      'Enregistrer un état du code',
    ],
    correctIndex: 3,
    explanation: 'Un commit conserve un état identifié des modifications du projet.',
  },
  {
    title: 'Quel appareil utilisons-nous pour tester sans téléphone physique ?',
    answers: ['Une imprimante', 'Le Pixel 7 virtuel', 'Une clé USB', 'Un NAS'],
    correctIndex: 1,
    explanation: 'L’émulateur Android Pixel 7 exécute notre application directement sur Windows 11.',
  },
  {
    title: 'Quel Hook React permet de gérer un état local ?',
    answers: ['useState', 'usePrint', 'useSQL', 'useZip'],
    correctIndex: 0,
    explanation: 'useState permet de mémoriser un état dans un composant React.',
  },
  {
    title: 'Quelle commande installe les dépendances npm d’un projet ?',
    answers: ['git push', 'flutter doctor', 'npm install', 'adb devices'],
    correctIndex: 2,
    explanation: 'npm install installe les dépendances déclarées dans package.json.',
  },
  {
    title: 'Que permet la commande « git push » ?',
    answers: [
      'Ouvrir l’émulateur',
      'Envoyer des commits vers un dépôt distant',
      'Compiler une APK directement',
      'Supprimer les fichiers temporaires',
    ],
    correctIndex: 1,
    explanation: 'git push transmet les commits locaux au dépôt GitHub distant configuré.',
  },
];

const OPTIONS = ['A', 'B', 'C', 'D'];

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const question = QUESTIONS[index];
  const answered = selected !== null;

  function startQuiz() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setScreen('quiz');
  }

  function chooseAnswer(optionIndex: number) {
    if (answered) return;
    setSelected(optionIndex);
    if (optionIndex === question.correctIndex) setScore((previous) => previous + 1);
  }

  function nextQuestion() {
    if (!answered) return;
    if (index + 1 === QUESTIONS.length) {
      setScreen('results');
    } else {
      setIndex((previous) => previous + 1);
      setSelected(null);
    }
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#071428" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.brandBar}>
          <Image source={require('./assets/images/sazotech_s.png')} style={styles.logoSmall} resizeMode="contain" />
          <View>
            <Text style={styles.brandName}>SAZOTECH</Text>
            <Text style={styles.brandCaption}>QUIZ ÉDUCATIF</Text>
          </View>
          <View style={styles.versionPill}>
            <Text style={styles.versionText}>V1 • TEST</Text>
          </View>
        </View>

        {screen === 'home' && (
          <>
            <View style={styles.hero}>
              <Image source={require('./assets/images/sazotech_s.png')} style={styles.logoHero} resizeMode="contain" />
              <Text style={styles.eyebrow}>APPRENDRE EN S'AMUSANT</Text>
              <Text style={styles.heroTitle}>SAZOTECH{ '\n' }QUIZ</Text>
              <Text style={styles.heroDescription}>
                Teste tes connaissances en informatique, React Native et développement mobile.
              </Text>
            </View>
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoHighlight}>08</Text>
                <Text style={styles.infoLabel}>questions</Text>
                <Text style={styles.infoHighlight}>04</Text>
                <Text style={styles.infoLabel}>choix</Text>
              </View>
              <Text style={styles.infoDescription}>
                Corrigé après chaque réponse • Score à la fin • Fonctionne hors ligne.
              </Text>
            </View>
            <Pressable onPress={startQuiz} style={styles.primaryButton} accessibilityRole="button">
              <Text style={styles.primaryButtonText}>Commencer le quiz  →</Text>
            </Pressable>
          </>
        )}

        {screen === 'quiz' && (
          <>
            <View style={styles.headingRow}>
              <Text style={styles.sectionTitle}>Question {index + 1}/{QUESTIONS.length}</Text>
              <Text style={styles.scoreText}>Score : {score}</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.trackFill, { width: `${((index + 1) / QUESTIONS.length) * 100}%` }]} />
            </View>
            <View style={styles.questionCard}>
              <Text style={styles.questionEyebrow}>CHOISIS UNE RÉPONSE</Text>
              <Text style={styles.questionTitle}>{question.title}</Text>
            </View>
            {question.answers.map((answer, answerIndex) => {
              const isCorrect = answered && answerIndex === question.correctIndex;
              const isWrong = answered && selected === answerIndex && answerIndex !== question.correctIndex;
              return (
                <Pressable
                  key={`${index}-${answerIndex}`}
                  onPress={() => chooseAnswer(answerIndex)}
                  disabled={answered}
                  accessibilityRole="button"
                  style={[styles.answerCard, isCorrect && styles.correctAnswer, isWrong && styles.wrongAnswer]}
                >
                  <View style={styles.answerBadge}><Text style={styles.answerBadgeText}>{OPTIONS[answerIndex]}</Text></View>
                  <Text style={styles.answerText}>{answer}</Text>
                </Pressable>
              );
            })}
            {answered && (
              <View style={styles.feedbackCard}>
                <Text style={styles.feedbackTitle}>{selected === question.correctIndex ? '✓ Bonne réponse !' : 'À retenir'}</Text>
                <Text style={styles.feedbackText}>{question.explanation}</Text>
              </View>
            )}
            <Pressable
              style={[styles.primaryButton, !answered && styles.disabledButton]}
              onPress={nextQuestion}
              disabled={!answered}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>{index + 1 === QUESTIONS.length ? 'Voir mon résultat  →' : 'Question suivante  →'}</Text>
            </Pressable>
          </>
        )}

        {screen === 'results' && (
          <View style={styles.resultsCard}>
            <Text style={styles.eyebrow}>QUIZ TERMINÉ</Text>
            <Text style={styles.resultIcon}>★</Text>
            <Text style={styles.resultTitle}>Bravo !</Text>
            <Text style={styles.resultScore}>{score} / {QUESTIONS.length}</Text>
            <Text style={styles.resultMessage}>
              {score === QUESTIONS.length
                ? 'Excellent, tu as répondu correctement à toutes les questions !'
                : score >= 5
                  ? 'Très bon résultat ! Continue à progresser.'
                  : 'Bien joué ! Recommence pour t’améliorer.'}
            </Text>
            <Pressable style={styles.primaryButton} onPress={startQuiz} accessibilityRole="button">
              <Text style={styles.primaryButtonText}>Recommencer le quiz  ↻</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={() => setScreen('home')} accessibilityRole="button">
              <Text style={styles.secondaryButtonText}>Retour à l'accueil</Text>
            </Pressable>
          </View>
        )}

        <Text style={styles.footer}>SAZOTECH Solutions • Prototype React Native + Expo</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#071428' },
  page: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 22, paddingBottom: 40 },
  brandBar: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  logoSmall: { width: 47, height: 47, marginRight: 10 },
  brandName: { color: '#F2FBFF', fontSize: 16, fontWeight: '900', letterSpacing: 2.6 },
  brandCaption: { color: '#75CEE8', fontSize: 9, fontWeight: '700', letterSpacing: 2.1 },
  versionPill: { marginLeft: 'auto', backgroundColor: '#102E47', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, borderWidth: 1, borderColor: '#1E5879' },
  versionText: { color: '#80E6FF', fontSize: 10, fontWeight: '800' },
  hero: { backgroundColor: '#0C2440', borderColor: '#1A5777', borderWidth: 1, borderRadius: 24, padding: 24, alignItems: 'center' },
  logoHero: { width: 120, height: 110, marginBottom: 12 },
  eyebrow: { color: '#66DFFF', fontSize: 11, letterSpacing: 2, fontWeight: '800', textAlign: 'center' },
  heroTitle: { color: '#FFFFFF', fontSize: 36, fontWeight: '900', textAlign: 'center', lineHeight: 42, marginTop: 10 },
  heroDescription: { color: '#C1D3E3', fontSize: 15, lineHeight: 23, textAlign: 'center', marginTop: 14 },
  infoCard: { backgroundColor: '#10253A', borderRadius: 20, padding: 20, marginTop: 18, borderWidth: 1, borderColor: '#183D5D' },
  infoRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  infoHighlight: { color: '#62E1FF', fontWeight: '900', fontSize: 25 },
  infoLabel: { color: '#DCEEF6', marginRight: 12, fontSize: 13 },
  infoDescription: { color: '#96B3C9', textAlign: 'center', lineHeight: 20, fontSize: 13, marginTop: 10 },
  primaryButton: { backgroundColor: '#38D2F0', borderRadius: 14, paddingVertical: 17, paddingHorizontal: 22, alignItems: 'center', marginTop: 20 },
  primaryButtonText: { color: '#062138', fontWeight: '900', fontSize: 16 },
  disabledButton: { opacity: 0.42 },
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  sectionTitle: { color: '#F1F9FF', fontSize: 21, fontWeight: '800' },
  scoreText: { color: '#74E8FF', fontWeight: '800', fontSize: 13 },
  track: { backgroundColor: '#19405B', borderRadius: 8, overflow: 'hidden', height: 7, marginTop: 15, marginBottom: 20 },
  trackFill: { backgroundColor: '#3CE0FF', height: '100%', borderRadius: 8 },
  questionCard: { borderRadius: 18, backgroundColor: '#102B43', borderWidth: 1, borderColor: '#286287', padding: 23, marginBottom: 15 },
  questionEyebrow: { color: '#72D4ED', fontWeight: '800', letterSpacing: 1.6, fontSize: 10 },
  questionTitle: { color: '#FFFFFF', fontSize: 21, fontWeight: '800', lineHeight: 30, marginTop: 13 },
  answerCard: { backgroundColor: '#11253B', borderRadius: 13, borderWidth: 1, borderColor: '#23465C', paddingVertical: 15, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  answerBadge: { width: 34, height: 34, borderRadius: 10, backgroundColor: '#1C4765', alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  answerBadgeText: { color: '#8FEAFF', fontWeight: '900' },
  answerText: { flex: 1, color: '#E9F7FF', fontSize: 14, lineHeight: 21, fontWeight: '600' },
  correctAnswer: { backgroundColor: '#143C38', borderColor: '#31D69C' },
  wrongAnswer: { backgroundColor: '#45222F', borderColor: '#F17E93' },
  feedbackCard: { backgroundColor: '#13374A', borderRadius: 13, marginTop: 16, padding: 16 },
  feedbackTitle: { color: '#7CF1DD', fontWeight: '800', fontSize: 15 },
  feedbackText: { color: '#D1E6F1', lineHeight: 21, fontSize: 13, marginTop: 7 },
  resultsCard: { backgroundColor: '#0F2842', padding: 25, borderRadius: 22, marginTop: 18, borderWidth: 1, borderColor: '#276082', alignItems: 'center' },
  resultIcon: { color: '#50DEFA', fontSize: 74, marginTop: 12 },
  resultTitle: { color: '#FFFFFF', fontWeight: '900', fontSize: 30 },
  resultScore: { color: '#62E4FF', fontWeight: '900', fontSize: 55, marginTop: 13 },
  resultMessage: { color: '#C7DEED', textAlign: 'center', fontSize: 15, lineHeight: 22, marginTop: 10, marginBottom: 20 },
  secondaryButton: { padding: 15, marginTop: 12 },
  secondaryButtonText: { color: '#90CBE9', fontWeight: '700', fontSize: 14 },
  footer: { color: '#6A8BA6', fontSize: 11, textAlign: 'center', marginTop: 24 },
});
