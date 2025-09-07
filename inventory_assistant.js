var itemName = "Chair"
var unitCost = 20
var currentStock = 100
var reorderLevel = 120
var targetStock = 200
var weeklyDemand = 20 
var supplierLeadTimeWeeks = 2

var weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity
var stockDeficit = Math.max(0, targetStock - currentStock)
var reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0
var estimatedReorderCost = reorderQuantity * unitCost
var reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks

console.log("Item name:",itemName)
console.log("Weeks of cover:", weeksOfCover.toFixed(2))
console.log("Reorder Now? -", reorderNow)
console.log("Recomended Reorder Quantity:", reorderQuantity)
console.log("Recomended Reorder Cost: $", estimatedReorderCost .toFixed(2))