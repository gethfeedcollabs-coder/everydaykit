// Connects each tool's URL slug to its working component.
// To add a tool: create its component in this folder, add it here,
// and add its text to src/data/tools.js.
import DiscountCalculator from './DiscountCalculator.jsx';
import UnitPriceComparison from './UnitPriceComparison.jsx';
import TipCalculator from './TipCalculator.jsx';
import BillSplitter from './BillSplitter.jsx';
import ElectricityCostCalculator from './ElectricityCostCalculator.jsx';

export const toolComponents = {
  'discount-calculator': DiscountCalculator,
  'unit-price-comparison': UnitPriceComparison,
  'tip-calculator': TipCalculator,
  'bill-splitter': BillSplitter,
  'electricity-cost-calculator': ElectricityCostCalculator,
};
