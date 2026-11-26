const DEFAULT_HEADLINES = [
  'Maharashtra Assembly passes landmark agricultural reform bill with bipartisan support',
  'Global tech leaders announce major AI safety accord at the Geneva Summit',
  'Indian stock market hits record high as GDP growth exceeds 7.5% for Q3',
];

interface BreakingNewsTickerProps {
  headlines?: string[];
}

export function BreakingNewsTicker({ headlines = DEFAULT_HEADLINES }: BreakingNewsTickerProps) {
  // Double the headlines for seamless looping
  const scrollContent = [...headlines, ...headlines];

  return (
    <div className="relative bg-[#8B1E2D] text-white overflow-hidden select-none border-b border-[#7A1825]">
      <div className="max-w-7xl mx-auto flex items-stretch">
        {/* Badge */}
        <div className="flex-shrink-0 flex items-center px-4 py-2 bg-[#6B1420] z-10">
          <span className="relative flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
            <span className="inline-block w-2 h-2 rounded-full bg-white animate-pulse" />
            Breaking
          </span>
        </div>

        {/* Scrolling area */}
        <div className="flex-1 overflow-hidden py-2">
          <div
            className="flex whitespace-nowrap"
            style={{
              animation: `ticker-scroll ${headlines.length * 10}s linear infinite`,
            }}
          >
            {scrollContent.map((headline, idx) => (
              <span
                key={`${headline}-${idx}`}
                className="inline-flex items-center text-sm font-medium mx-8"
              >
                <span className="inline-block w-1 h-1 rounded-full bg-white/60 mr-3 flex-shrink-0" />
                {headline}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Keyframes injected via style tag */}
      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
