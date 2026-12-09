// Connects each tool's URL slug to its working component.
// To add a tool: create its component in this folder, add it here,
// and add its text to src/data/tools.js.
import DiscountCalculator from './DiscountCalculator.jsx';
import UnitPriceComparison from './UnitPriceComparison.jsx';
import TipCalculator from './TipCalculator.jsx';
import BillSplitter from './BillSplitter.jsx';
import ElectricityCostCalculator from './ElectricityCostCalculator.jsx';
import PaintCalculator from './PaintCalculator.jsx';
import AgeCalculator from './AgeCalculator.jsx';
import DateDifferenceCalculator from './DateDifferenceCalculator.jsx';
import CountdownCalculator from './CountdownCalculator.jsx';
import ReturnDeadlineCalculator from './ReturnDeadlineCalculator.jsx';
import MovingChecklist from './MovingChecklist.jsx';
import ExpiryDateTracker from './ExpiryDateTracker.jsx';
import WorkingHoursCalculator from './WorkingHoursCalculator.jsx';
import TripBudgetCalculator from './TripBudgetCalculator.jsx';
import ImageCompressor from './ImageCompressor.jsx';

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
};
