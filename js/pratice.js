// easy car vehicle inventory app
/*
const vehicleBrand = 'BYD'; // const because the brand is not going to change 
let vehicleModel = 'Yuan Plus'; // let because there are various models 
let vehiclePrice = 49000; // the price can also change especially if we're offing discounts or we're selling used vehicles
let isAvailable = true; // 
let stockQuantity = 5; // let is used because our stock can fluctuate

console.log(vehicleBrand);
console.log(vehicleModel);
console.log(vehiclePrice);
console.log(isAvailable);
console.log(stockQuantity);
*/

/*
// sales and taxes calculation

const vehiclePrice = 49000;
const discount = 2500;
const vatRate = 0.10;
let stockQuantity = 5;

const discountedPrice = vehiclePrice - discount;
console.log(discountedPrice); // calculates the discount

const vatAmount = discountedPrice * vatRate; 
console.log(vatAmount); // calculates the tax
const finalPrice = vatAmount + discountedPrice;
console.log(finalPrice); // calculates the price including vat

stockQuantity --;
console.log(stockQuantity);

console.log(`The discounted price is ${discountedPrice}, the tax rate is ${vatAmount}, and the final price is ${finalPrice}`);
*/

/*
const customerBudget = 50000;
const vehiclePrice = 49000;
const minimumDeposit = 5000;
const customerDeposit = 4500;
let stockQuantity = 3;

const canAfford = customerBudget >= vehiclePrice;
console.log(canAfford);

const depositQualification = minimumDeposit === customerDeposit || customerDeposit > minimumDeposit;
console.log(depositQualification);

const vehicleStock = stockQuantity > 0;
console.log(vehicleStock);

const isBudgetEuqal = customerBudget === vehiclePrice;
console.log(isBudgetEuqal);

const isNotEqualToMin = customerDeposit !== minimumDeposit;
console.log(isNotEqualToMin);
*/

/*
const customerIncome = 3500;
const minimumIncome = 3000;
const customerDeposit = 6000;
const minimumDeposit = 5000;

const isEmployed = true;
const hasGuarantor = false;
const hasOutstandingDebt = false;

// three veriables to meet or exceed min income and deposit

const qualifiesForFinancing = customerIncome >= minimumIncome && customerDeposit >= minimumDeposit;

const meetsEmploymentRequirement = hasGuarantor || isEmployed;

const isEligible = qualifiesForFinancing && meetsEmploymentRequirement && !hasOutstandingDebt; 

console.log(qualifiesForFinancing);
console.log(meetsEmploymentRequirement);
console.log(isEligible);
*/
/*
const purchaseAmount = 4500;
const isReturningCustomer = true;
let discountRate = 0;

if (purchaseAmount >= 5000) {
  discountRate = 0.15;
} else if (purchaseAmount >= 3000 && isReturningCustomer) {
  discountRate = 0.10;
} else {
  discountRate = 0;
}

// discount amount
const discountAmount = purchaseAmount * discountRate;
console.log(discountAmount);

// final price
const finalPrice = purchaseAmount - DiscountAmount;
console.log(finalPrice);

console.log(`Congrats returning customer, your discount rate is: ${discountRate * 100}%, and your discount amount is ${discountAmount}, and your final price is ${finalPrice}.`);
*/



/* const monthlySales = 65000;
const isSeniorEmployee = true;
let commissionRate = 0;

// condition
if (monthlySales >= 80000) {
  commissionRate = 0.05;
} else if (monthlySales >= 50000 && isSeniorEmployee) {
  commissionRate = 0.03;
} else {
  commissionRate = 0.01;
}

// total commission earned
const commissionEarned = monthlySales * commissionRate;
console.log(commissionEarned);

// results
console.log(`Your monthly sales is : ${monthlySales}, your commission rate is: ${commissionRate * 100}%, and your total commission for is month is: ${commissionEarned}`);*/

/*
// functions 
const vehiclePrice = 35000;
const taxRate = 0.10;

function calculateTax(price, rate) {
  const newTax = price * rate;
  return newTax;
}

const taxAmount = calculateTax(vehiclePrice, taxRate)
console.log(taxAmount);

// second function 

function calculateFinalPrince(price, tax) {
  const finalCost = price + tax;
  return finalCost;  
}

const finalPrice = calculateFinalPrince(vehiclePrice, taxAmount);
console.log(finalPrice);
*/

// dealership reusable affordablility checker 
/* Recieve the customer's budget and vehicle price.
   Determine whether the customer has enough money.
   if they do return true, if not return false.
   call the checker (function)
   store the return in a veriable
   display the result.
*/

/*
const customerBudget = 45000;
const vehiclePrice = 40000;

function canAffordVehicle(budget, price) {
  if (budget >= price) {
    return true;
  } else {
    return false;
  }

}

const canAfford = canAffordVehicle(customerBudget, vehiclePrice);
console.log(canAfford);
*/

/* a customer wants to finance.
calculate the load amount
figure out if the customer qualifies for financing
let me know with a boolean
*/


/*
const vehiclePrice = 40000;
const downPayment = 10000;
const customerIncome = 4500;
const minimumIncome = 3500;

function calculateLoanAmount(price, downPayment) {
  return price - downPayment;
}

const totalLoan = calculateLoanAmount(vehiclePrice, downPayment);
console.log(totalLoan);

function qualifiesForFinancing(customerIncome, minFinancingIncome) {
  if (customerIncome >= minFinancingIncome) {
    return true;
  } else {
    return false;
  }
}

const isafforable = qualifiesForFinancing(customerIncome, minimumIncome);
console.log(isafforable);

console.log(`
  Vehicle price: $${vehiclePrice}
  Downpayment: $${downPayment}
  Loan amount: $${totalLoan}
  Qualifies for financing: ${isafforable}`);
  */

  const unitPrice = 250;
  const quantity = 8;
  const taxRate = 0.10;

  function calculateSubtotal(basePrice, quantity) {
    return basePrice * quantity;
  }

  const subTotal = calculateSubtotal(unitPrice, quantity);
  console.log(subTotal);

  // disount. We need a set of conditions for this one where a certain percentage is applied based on spending.

  function DiscountRate(spendingLimit) {
    if (spendingLimit >= 2000) {
      return 0.15;
    } else if (spendingLimit >= 1000) {
      return 0.10;
    } else {
      return 0;
    }
  }

  const availableDisount = DiscountRate(subTotal);
  console.log(availableDisount);

  // calculates the discount and the total
  function applyDisount(grossAmount, appliedDiscount) {
    const newDiscount = (grossAmount * appliedDiscount);
    return grossAmount - newDiscount;
  }

  const discountedPrice = applyDisount(subTotal,availableDisount); 
  console.log(discountedPrice);

  // we need to use math to calculate the tax after the discount has been applied. 
  function calculateTax(vat, totalDiscount) {
    return vat * totalDiscount;
  }

  const vatPrice = calculateSubtotal(discountedPrice, taxRate);
  console.log(vatPrice);

  // Final total
  console.log(`
    Subtotal: $${subTotal}
    Discount rate: ${availableDisount * 100}%
    Discounted subtotal: $${discountedPrice}
    VAT: $${vatPrice} 
    Final total: $${discountedPrice + vatPrice}`);