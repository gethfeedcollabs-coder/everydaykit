// Connects each tool's URL slug to its working component.
// To add a tool: create its component in this folder, add it here,
// and add its text to src/data/tools.js.
// Each tool is loaded only when its page is opened, which keeps the site fast.
import { lazy } from 'react';

const DiscountCalculator = lazy(() => import('./DiscountCalculator.jsx'));
const UnitPriceComparison = lazy(() => import('./UnitPriceComparison.jsx'));
const TipCalculator = lazy(() => import('./TipCalculator.jsx'));
const BillSplitter = lazy(() => import('./BillSplitter.jsx'));
const ElectricityCostCalculator = lazy(() => import('./ElectricityCostCalculator.jsx'));
const PaintCalculator = lazy(() => import('./PaintCalculator.jsx'));
const AgeCalculator = lazy(() => import('./AgeCalculator.jsx'));
const DateDifferenceCalculator = lazy(() => import('./DateDifferenceCalculator.jsx'));
const CountdownCalculator = lazy(() => import('./CountdownCalculator.jsx'));
const ReturnDeadlineCalculator = lazy(() => import('./ReturnDeadlineCalculator.jsx'));
const MovingChecklist = lazy(() => import('./MovingChecklist.jsx'));
const ExpiryDateTracker = lazy(() => import('./ExpiryDateTracker.jsx'));
const WorkingHoursCalculator = lazy(() => import('./WorkingHoursCalculator.jsx'));
const TripBudgetCalculator = lazy(() => import('./TripBudgetCalculator.jsx'));
const ImageCompressor = lazy(() => import('./ImageCompressor.jsx'));
const CalorieCalculator = lazy(() => import('./CalorieCalculator.jsx'));
const ProteinCalculator = lazy(() => import('./ProteinCalculator.jsx'));
const BmiCalculator = lazy(() => import('./BmiCalculator.jsx'));
const WaterIntakeCalculator = lazy(() => import('./WaterIntakeCalculator.jsx'));
const WeightLossTracker = lazy(() => import('./WeightLossTracker.jsx'));
const CurrencyConverter = lazy(() => import('./CurrencyConverter.jsx'));
const LoanCalculator = lazy(() => import('./LoanCalculator.jsx'));
const MortgageCalculator = lazy(() => import('./MortgageCalculator.jsx'));
const CompoundInterestCalculator = lazy(() => import('./CompoundInterestCalculator.jsx'));
const PercentageCalculator = lazy(() => import('./PercentageCalculator.jsx'));
const UnitConverter = lazy(() => import('./UnitConverter.jsx'));
const TimerTool = lazy(() => import('./TimerTool.jsx'));
const Stopwatch = lazy(() => import('./Stopwatch.jsx'));
const QrCodeGenerator = lazy(() => import('./QrCodeGenerator.jsx'));
const PasswordGenerator = lazy(() => import('./PasswordGenerator.jsx'));

export const toolComponents = {
  'discount-calculator': DiscountCalculator,
  'unit-price-comparison': UnitPriceComparison,
  'tip-calculator': TipCalculator,
  'bill-splitter': BillSplitter,
  'electricity-cost-calculator': ElectricityCostCalculator,
  'paint-calculator': PaintCalculator,
  'age-calculator': AgeCalculator,
  'date-difference-calculator': DateDifferenceCalculator,
  'countdown-calculator': CountdownCalculator,
  'return-deadline-calculator': ReturnDeadlineCalculator,
  'moving-checklist': MovingChecklist,
  'expiry-date-tracker': ExpiryDateTracker,
  'working-hours-calculator': WorkingHoursCalculator,
  'trip-budget-calculator': TripBudgetCalculator,
  'image-compressor': ImageCompressor,
  'calorie-calculator': CalorieCalculator,
  'protein-calculator': ProteinCalculator,
  'bmi-calculator': BmiCalculator,
  'water-intake-calculator': WaterIntakeCalculator,
  'weight-loss-tracker': WeightLossTracker,
  'currency-converter': CurrencyConverter,
  'loan-calculator': LoanCalculator,
  'mortgage-calculator': MortgageCalculator,
  'compound-interest-calculator': CompoundInterestCalculator,
  'percentage-calculator': PercentageCalculator,
  'unit-converter': UnitConverter,
  'timer': TimerTool,
  'stopwatch': Stopwatch,
  'qr-code-generator': QrCodeGenerator,
  'password-generator': PasswordGenerator,
};
