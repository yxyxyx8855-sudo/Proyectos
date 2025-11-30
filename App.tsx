import React, { useState } from 'react';
import { Language } from './types';
import { UI_LABELS, THEORY_DATA, DIALOGUES, QUIZ_QUESTIONS, READING_TEXT, COMPLETION_EXERCISES } from './data';
import LanguageToggle from './components/LanguageToggle';
import Section from './components/Section';
import { QuizCard, RevealCard } from './components/ExerciseBlock';
import { BookOpen, AlertTriangle, MessageCircle, PlayCircle, PenTool, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ru');

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-800 text-transparent bg-clip-text">
              MaxMilProd
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#theory" className="hover:text-blue-600 transition">{UI_LABELS.nav.theory[lang]}</a>
            <a href="#situations" className="hover:text-blue-600 transition">{UI_LABELS.nav.situations[lang]}</a>
            <a href="#exercises" className="hover:text-blue-600 transition">{UI_LABELS.nav.exercises[lang]}</a>
            <a href="#reading" className="hover:text-blue-600 transition">{UI_LABELS.nav.reading[lang]}</a>
          </nav>

          <LanguageToggle currentLang={lang} onToggle={setLang} />
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-900 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            {UI_LABELS.heroTitle[lang]}
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            {UI_LABELS.heroSubtitle[lang]}
          </p>
        </div>
      </div>

      <main className="flex-grow">
        
        {/* Theory Sections */}
        <div id="theory">
          {THEORY_DATA.map((section, index) => (
            <Section 
              key={section.id} 
              id={section.id} 
              title={section.title[lang]} 
              bgColor={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
            >
              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-gray-700">
                  {section.description[lang]}
                </p>
                
                {/* Formula Box */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-md">
                  <h3 className="text-sm font-bold text-blue-800 uppercase mb-1 tracking-wide">
                    {UI_LABELS.common.formula[lang]}
                  </h3>
                  <code className="text-lg md:text-xl font-mono text-blue-900 block bg-white/50 p-2 rounded">
                    {section.formula}
                  </code>
                </div>

                {/* Examples */}
                <div>
                  <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    {UI_LABELS.common.examples[lang]}
                  </h3>
                  <ul className="space-y-3">
                    {section.examples.map((ex, idx) => (
                      <li key={idx} className="bg-white border border-gray-200 p-3 rounded shadow-sm hover:shadow-md transition">
                        <p className="text-lg text-gray-900 mb-1" dangerouslySetInnerHTML={{ __html: ex.sentence }} />
                        <p className="text-sm text-gray-500 italic">
                          — {ex.context[lang]}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mistakes */}
                <div className="bg-red-50 p-4 rounded-md border border-red-100">
                  <h3 className="flex items-center gap-2 font-bold text-red-800 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    {UI_LABELS.common.mistakes[lang]}
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-red-700">
                    {section.mistakes.map((mistake, idx) => (
                      <li key={idx}>{mistake[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>
          ))}
        </div>

        {/* Real Situations */}
        <Section id="situations" title={UI_LABELS.nav.situations[lang]} bgColor="bg-indigo-50">
          <div className="grid md:grid-cols-2 gap-8">
            {DIALOGUES.map((dialogue, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
                <h3 className="font-bold text-lg mb-4 text-indigo-900 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  {dialogue.title[lang]}
                </h3>
                <div className="space-y-3 mb-6">
                  {dialogue.lines.map((line, lIdx) => (
                    <div key={lIdx} className={`p-3 rounded-lg text-sm ${lIdx % 2 === 0 ? 'bg-gray-100 ml-0 mr-8' : 'bg-blue-100 ml-8 mr-0'}`}>
                      <span className="font-bold block text-xs text-gray-500 mb-1">{line.speaker}</span>
                      <p className="text-gray-800">{line.text}</p>
                    </div>
                  ))}
                </div>
                
                {/* Audio Placeholder */}
                <div className="mb-4 bg-gray-800 text-gray-300 rounded-md p-3 flex items-center justify-center gap-3">
                    <PlayCircle className="w-6 h-6" />
                    <span className="text-sm font-mono">{UI_LABELS.common.audioPlaceholder[lang]}</span>
                </div>

                <div className="text-sm text-gray-600 italic border-t pt-3">
                  {dialogue.commentary[lang]}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Exercises */}
        <Section id="exercises" title={UI_LABELS.nav.exercises[lang]}>
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Level 1: Recognition */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-purple-600" />
                {lang === 'ru' ? 'Уровень 1: Тест' : 'Nivel 1: Test'}
              </h3>
              <p className="mb-4 text-gray-600">
                {lang === 'ru' ? 'Выберите правильную форму глагола для каждого типа.' : 'Elige la forma verbal correcta para cada tipo.'}
              </p>
              {QUIZ_QUESTIONS.map((q) => (
                <QuizCard key={q.id} question={q} lang={lang} />
              ))}
            </div>

            {/* Level 2: Completion */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <PenTool className="w-5 h-5 text-teal-600" />
                {lang === 'ru' ? 'Уровень 2: Дополните' : 'Nivel 2: Completar'}
              </h3>
              <p className="mb-4 text-gray-600">
                {lang === 'ru' ? 'Подумайте, как закончить фразу, затем проверьте себя.' : 'Piensa cómo terminar la frase, luego compruébalo.'}
              </p>
              <div className="space-y-4">
                {COMPLETION_EXERCISES.map((ex, idx) => (
                  <RevealCard key={idx} prompt={ex.prompt} answer={ex.answer} lang={lang} />
                ))}
              </div>
              
              <div className="mt-8 bg-amber-50 p-4 rounded border border-amber-200 text-sm text-amber-900">
                <strong>{lang === 'ru' ? 'Совет:' : 'Consejo:'}</strong>
                <br />
                {lang === 'ru' 
                  ? 'Попробуйте написать свои собственные примеры для каждого типа на бумаге.' 
                  : 'Intenta escribir tus propios ejemplos para cada tipo en papel.'}
              </div>
            </div>
          </div>
        </Section>

        {/* Reading */}
        <Section id="reading" title={UI_LABELS.nav.reading[lang]} bgColor="bg-gray-50">
          <div className="bg-white p-8 rounded-lg shadow-sm max-w-3xl mx-auto">
            <h3 className="text-2xl font-serif text-gray-900 mb-4">{READING_TEXT.title}</h3>
            <p className="text-gray-600 mb-6 italic text-sm">{READING_TEXT.instruction[lang]}</p>
            
            <div className="prose prose-lg text-gray-800 mb-8 leading-relaxed">
              {READING_TEXT.content}
            </div>

            <div className="border-t pt-6">
              <h4 className="font-bold text-gray-900 mb-4">
                {lang === 'ru' ? 'Вопросы по тексту' : 'Preguntas de comprensión'}
              </h4>
              <div className="space-y-4">
                {READING_TEXT.questions.map((q, idx) => (
                  <RevealCard key={idx} prompt={q.question} answer={q.answer} lang={lang} />
                ))}
              </div>
            </div>
          </div>
        </Section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 flex flex-col items-center gap-4">
          <span className="text-xl font-bold tracking-wider text-gray-400 uppercase">MaxMilProd</span>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Spanish Grammar Guide.
            {lang === 'ru' ? ' Сделано с любовью к языкам.' : ' Hecho con amor por los idiomas.'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;