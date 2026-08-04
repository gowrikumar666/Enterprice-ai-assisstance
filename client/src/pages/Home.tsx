import { useState } from "react";
import api from "../services/api";

function Home() {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [fromLanguage, setFromLanguage] = useState("English");
  const [toLanguage, setToLanguage] = useState("Telugu");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
  if (!text.trim()) {
    alert("Please enter some text.");
    return;
  }

  try {
    setLoading(true);

    const response = await api.post("/translate", {
      text,
      from: fromLanguage,
      to: toLanguage,
    });

    setTranslatedText(response.data.translatedText);
  } catch (error: any) {
    console.error(error);
    const message = error?.response?.data?.error || "Translation failed";
    alert(message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-8">
          AI Translator
        </h1>

        {/* From Language */}
        <div className="mb-5">
          <label className="block mb-2 font-semibold">
            From Language
          </label>

          <select
            value={fromLanguage}
            onChange={(e) => setFromLanguage(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
            <option>Tamil</option>
            <option>Kannada</option>
            <option>Malayalam</option>
          </select>
        </div>

        {/* To Language */}
        <div className="mb-5">
          <label className="block mb-2 font-semibold">
            To Language
          </label>

          <select
            value={toLanguage}
            onChange={(e) => setToLanguage(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
            <option>Tamil</option>
            <option>Kannada</option>
            <option>Malayalam</option>
          </select>
        </div>

        {/* Input Text */}
        <div className="mb-5">
          <label className="block mb-2 font-semibold">
            Enter Text
          </label>

          <textarea
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something to translate..."
            className="w-full border rounded-lg p-3 resize-none"
          />
        </div>

        {/* Translate Button */}
        <button
          onClick={handleTranslate}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:bg-gray-400"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        {/* Result */}
        <div className="mt-8">
          <label className="block mb-2 font-semibold">
            Translated Text
          </label>

          <div className="border rounded-lg p-4 min-h-[150px] bg-gray-50">
            {translatedText || (
              <span className="text-gray-400">
                Translation will appear here...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;