
export interface TradeAnalysis {
  id: string;
  timestamp: number;
  image: string;
  data: {
    instrument: string;
    timeframe: string;
    direction: 'Buy' | 'Sell';
    entryPrice: string;
    stopLoss: string;
    takeProfit: string;
    riskRewardRatio: string;
    session: string;
    marketStructure: string;
    isInferred: boolean;
  };
  setup: {
    primary: string;
    confluences: string[];
    logic: string;
  };
  evaluation: {
    entryTiming: 'Early' | 'Optimal' | 'Late';
    stopPlacement: 'Logical' | 'Tight' | 'Loose';
    targetPlacement: string;
    grade: 'A' | 'B' | 'C';
  };
  psychology: {
    ruleBased: boolean;
    disciplineNotes: string;
    emotions: string;
  };
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  ANALYZE = 'ANALYZE',
  HISTORY = 'HISTORY'
}
