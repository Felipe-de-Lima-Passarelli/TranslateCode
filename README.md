# 🌐 Tradutor Code

Um tradutor de texto simples, rápido e funcional, inspirado em ferramentas modernas como o Google Translate.  
Permite traduzir textos em tempo real entre diferentes idiomas utilizando uma API externa.

---

## 🚀 Tecnologias utilizadas

- Next.js
- React
- TypeScript
- TailwindCSS
- API MyMemory (tradução)

---

## ✨ Funcionalidades

- 🌍 Tradução entre múltiplos idiomas
- 🔄 Troca rápida entre idiomas (swap)
- ⏱️ Tradução automática com debounce
- ⚡ Feedback visual de carregamento
- 📱 Layout responsivo
- 🎯 Interface simples e intuitiva

---

## 🧠 Lógica principal

A tradução acontece automaticamente sempre que o usuário digita:

- Uso de `useEffect` para observar mudanças no texto e idiomas
- `setTimeout` para criar um **debounce** (evita muitas requisições)
- Consumo da API:

```ts
const url = `https://api.mymemory.translated.net/get?q=${text}&langpair=${from}|${to}`;
```

---

## 🔁 Troca de idiomas

O botão de swap inverte os idiomas e mantém a experiência fluida:

```ts
const handleSwapLanguages = () => {
  setPrimaryLanguage(secundaryLanguage);
  setSecundaryLanguage(primaryLanguage);
  setTextTranslate(translatedText);
};
```

---

## 📂 Estrutura do projeto

```
src/
 ├── app/
 │    └── page.tsx
 ├── components/
 │    ├── Header.tsx
 │    ├── Main.tsx
 │    └── Footer.tsx
```

---

## 🎯 Aprendizados

- Controle de estado com React
- Uso de `useEffect` com debounce
- Consumo de API externa
- UX focada em feedback e fluidez
- Organização de componentes no Next.js

---

## 📸 Preview

Interface inspirada em tradutores modernos, com foco em simplicidade e usabilidade.

---

## 👨‍💻 Autor

Desenvolvido por **Felipe de Lima Passarelli**

- GitHub: https://github.com/Felipe-de-Lima-Passarelli

---
