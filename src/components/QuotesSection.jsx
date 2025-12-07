import React, { useState, useEffect } from "react";

const QuotesSection = () => {
  const [quote, setQuote] = useState({ content: "", author: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://vishalxdogra.github.io/cancer-awareness-api/data.json"
      );

      if (!response.ok) throw new Error("Failed to fetch quote");

      const data = await response.json();

      // 💡 Pick a random fact OR random inspirational quote
      if (data.quotes && Array.isArray(data.quotes)) {
        const randomQuote =
          data.quotes[Math.floor(Math.random() * data.quotes.length)];

        setQuote({
          content: randomQuote.content,
          author: randomQuote.author,
        });
      } else if (data.facts && Array.isArray(data.facts)) {
        const randomFact =
          data.facts[Math.floor(Math.random() * data.facts.length)];

        setQuote({
          content: randomFact,
          author: "Cancer Awareness",
        });
      } else {
        throw new Error("API format incorrect");
      }
    } catch (err) {
      setError("Unable to fetch inspiration. Showing fallback message.");

      setQuote({
        content:
          "Hope is being able to see that there is light despite all of the darkness.",
        author: "Desmond Tutu",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 11000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-white rounded-2xl p-8 md:p-10 shadow-xl overflow-hidden">
      {/* Gradient floating background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none -z-10 bg-gradient-to-br from-pink-100 via-purple-100 to-teal-100"></div>
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-30 animate-pulse-slow"></div>
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse-slow"></div>

      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Daily Inspiration
      </h2>

      <div className="rounded-xl p-6 md:p-8 min-h-[200px] flex flex-col justify-center items-center bg-white/70 backdrop-blur-md shadow-inner border border-purple-100">
        {loading ? (
          <div className="text-gray-500 text-lg animate-pulse">
            Fetching inspiration...
          </div>
        ) : (
          <>
            <blockquote className="text-xl md:text-2xl text-gray-800 text-center italic mb-6 leading-relaxed animate-fade-in">
              "{quote.content}"
            </blockquote>

            <p className="text-lg text-gray-600 font-semibold animate-fade-in">
              — {quote.author}
            </p>
          </>
        )}

        {error && (
          <p className="text-red-600 mt-2 text-sm animate-fade-in">{error}</p>
        )}
      </div>

      <button
        onClick={fetchQuote}
        disabled={loading}
        className="mt-6 w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed animate-button-glow"
      >
        {loading ? "Loading..." : "Refresh Quote"}
      </button>

      {/* Custom Animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        @keyframes pulse-slow {
          0% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0.7; transform: scale(1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        @keyframes button-glow {
          0% { box-shadow: 0 0 0px rgba(236,72,153,0.4); }
          50% { box-shadow: 0 0 18px rgba(236,72,153,0.6); }
          100% { box-shadow: 0 0 0px rgba(236,72,153,0.4); }
        }
        .animate-button-glow {
          animation: button-glow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default QuotesSection;