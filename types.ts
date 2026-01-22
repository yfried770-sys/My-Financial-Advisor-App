
export interface SentimentHeadline {
  title: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  source: string;
}

export interface HistoricalInsight {
  period: string;
  performance: string;
  context: string;
}

export interface TechnicalIndicators {
  rsi: { value: number; status: 'Oversold' | 'Overbought' | 'Neutral' };
  macd: { value: string; signal: 'Bullish' | 'Bearish' | 'Neutral' };
  bollingerBands: { position: 'Upper' | 'Lower' | 'Middle'; squeeze: boolean };
}

export interface StockPrediction {
  ticker: string;
  currentPrice: number;
  predictedPrice: number;
  confidence: number;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  sentimentScore: number; // 0 to 100
  sentimentBreakdown: SentimentHeadline[];
  historicalInsights: HistoricalInsight[];
  technicalIndicators: TechnicalIndicators;
  timeframe: string;
  reasoning: string;
  macroFactors: string[];
  microFactors: string[];
  sources: { title: string; uri: string }[];
}

export interface TopPick {
  ticker: string;
  expectedGain: string;
  catalyst: string;
  sentiment: 'Bullish' | 'Extreme Bullish';
  rating: 'Strong Buy' | 'Buy' | 'Speculative Buy';
  timeframe: string;
}

export interface MarketIndicator {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

export interface ChartData {
  time: string;
  price: number;
  prediction?: number;
}
