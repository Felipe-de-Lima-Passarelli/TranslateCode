"use client";

import { useState, useEffect } from "react";

const languages = [
  { code: "en", name: "Inglês" },
  { code: "es", name: "Espanhol" },
  { code: "fr", name: "Francês" },
  { code: "de", name: "Alemão" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
];

const Main = () => {
  const [primaryLanguage, setPrimaryLanguage] = useState("pt");
  const [secundaryLanguage, setSecundaryLanguage] = useState("en");
  const [textTranslate, setTextTranslate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [translatedText, setTranslatedText] = useState("");

  const handleSwapLanguages = () => {
    setPrimaryLanguage(secundaryLanguage);
    setSecundaryLanguage(primaryLanguage);
    setTextTranslate(translatedText);
  };

  useEffect(() => {
    if (!textTranslate.trim()) {
      setTranslatedText("");
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setIsLoading(true);

        const url = `https://api.mymemory.translated.net/get?q=${textTranslate}&langpair=${primaryLanguage}|${secundaryLanguage}`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP ERROR: ${response.status}`);
        }

        const data = await response.json();

        setTranslatedText(data.responseData.translatedText);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [textTranslate, primaryLanguage, secundaryLanguage]);

  return (
    <main className="flex flex-row items-start justify-center px-4 py-8 flex-1">
      <div className="w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex flex-row items-center justify-between p-4 border-b-gray-200 shadow-sm">
          <select
            className="text-sm text-[#3C4043] appearance-none cursor-pointer p-2"
            value={primaryLanguage}
            onChange={(e) => setPrimaryLanguage(e.target.value)}
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
          <button
            onClick={handleSwapLanguages}
            className="p-2 rounded-full hover:bg-gray-100 outline-none cursor-pointer duration-300"
          >
            <svg
              className="w-5 h-5 text-[#5F6368]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </button>
          <select
            className="text-sm text-[#3C4043] appearance-none cursor-pointer p-2"
            value={secundaryLanguage}
            onChange={(e) => setSecundaryLanguage(e.target.value)}
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-4">
            <textarea
              className="w-full h-40 text-lg text-[#3C4043] bg-transparent resize-none border-none outline-none"
              placeholder="Digite seu texto..."
              value={textTranslate}
              onChange={(e) => setTextTranslate(e.target.value)}
            />
          </div>
          <div className="p-4 bg-[#F5F5F5] border-l border-gray-200 relative">
            {isLoading ? (
              <div className="flex flex-row items-center justify-center absolute inset-0">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-blue-500"></div>
              </div>
            ) : (
              <p className="text-lg text-[#3C4043] px-2">{translatedText}</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Main;
