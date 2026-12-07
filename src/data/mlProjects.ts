export interface GoldPipelineStage {
  id: 'eda' | 'features' | 'rf' | 'tuning';
  pill: string;
  label: string;
  note: string;
  baselinePoints: string;
  predictedPoints: string;
}

export interface PollutantDetail {
  id: 'pm25' | 'pm10' | 'no2';
  symbol: string;
  fullName: string;
  particleSpec: string;
  primarySource: string;
  pipelineRole: string;
  emphasisSegment: number;
}

export const GOLD_STACK: string[] = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Random Forest',
];

export const GOLD_PIPELINE_STAGES: GoldPipelineStage[] = [
  {
    id: 'eda',
    pill: '01 EDA',
    label: 'Exploratory Data Analysis',
    note: 'Inspected 100+ historical market records for missing values, distribution skew, and price outliers before splitting.',
    baselinePoints: '4,42 18,36 32,39 46,28 60,31 74,20 88,24 102,14 116,17',
    predictedPoints: '4,40 18,38 32,36 46,32 60,29 74,24 88,22 102,18 116,16',
  },
  {
    id: 'features',
    pill: '02 Features',
    label: 'Feature Engineering',
    note: 'Selected correlated market indicators and normalized predictors to stabilize regression tree splits.',
    baselinePoints: '4,42 18,36 32,39 46,28 60,31 74,20 88,24 102,14 116,17',
    predictedPoints: '4,41 18,37 32,38 46,30 60,30 74,22 88,23 102,16 116,17',
  },
  {
    id: 'rf',
    pill: '03 Random Forest',
    label: 'Random Forest Regression',
    note: 'Trained an ensemble of decision trees to capture non-linear pricing movements without overfitting.',
    baselinePoints: '4,42 18,36 32,39 46,28 60,31 74,20 88,24 102,14 116,17',
    predictedPoints: '4,41.5 18,36.5 32,38.5 46,28.8 60,30.5 74,20.8 88,23.5 102,14.8 116,16.8',
  },
  {
    id: 'tuning',
    pill: '04 Tuning & Eval',
    label: 'Hyperparameter Tuning & Evaluation',
    note: 'Tuned tree depth and estimator count via cross-validation, achieving a reported R² = 0.98 on evaluation.',
    baselinePoints: '4,42 18,36 32,39 46,28 60,31 74,20 88,24 102,14 116,17',
    predictedPoints: '4,42 18,36.2 32,38.8 46,28.2 60,31 74,20.2 88,23.8 102,14.2 116,17',
  },
];

export const AQI_STACK: string[] = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Environmental Data',
];

export const AQI_BANDS = [
  'Good',
  'Satisfactory',
  'Moderate',
  'Poor',
  'Severe',
] as const;

export const POLLUTANTS: PollutantDetail[] = [
  {
    id: 'pm25',
    symbol: 'PM2.5',
    fullName: 'Fine Particulate Matter',
    particleSpec: '≤ 2.5 µm aerodynamic diameter',
    primarySource: 'Combustion exhaust, industrial aerosols, secondary atmospheric reactions',
    pipelineRole:
      'Primary high-sensitivity predictor after missing-value imputation, skew handling, and correlation trend checks.',
    emphasisSegment: 3,
  },
  {
    id: 'pm10',
    symbol: 'PM10',
    fullName: 'Coarse Particulate Matter',
    particleSpec: '≤ 10 µm inhalable particles',
    primarySource: 'Road dust resuspension, construction activity, regional particulate drift',
    pipelineRole:
      'Evaluated alongside PM2.5 ratios during environmental EDA to separate coarse dust spikes from combustion peaks.',
    emphasisSegment: 2,
  },
  {
    id: 'no2',
    symbol: 'NO₂',
    fullName: 'Nitrogen Dioxide',
    particleSpec: 'Gaseous traffic & fuel oxidant',
    primarySource: 'Urban vehicular emissions, power generation, localized traffic corridors',
    pipelineRole:
      'Normalized and tested against AQI target sensitivity to capture urban emissions shifts in supervised modeling.',
    emphasisSegment: 2,
  },
];
