function calculateDiscountPrice(price, discountPercent) {
  return price - (price * discountPercent / 100);
}
function calculateCartTotal(cartItems) {
  return cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
}
function formatPrice(price) {
  return `${price.toFixed(2)} EGP`;
}
function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

function estimateDelivery(distanceKm, averageSpeedKmH = 50) {
  const hours = distanceKm / averageSpeedKmH;
  const days = Math.ceil(hours / 24);
  const arrivalDate = new Date();
  arrivalDate.setHours(arrivalDate.getHours() + hours);

  return {
    distanceKm,
    durationHours: parseFloat(hours.toFixed(1)),
    durationDays: days,
    estimatedArrival: arrivalDate.toDateString(),
    message: `Your order will take about ${hours.toFixed(1)} hours (${days} day${days > 1 ? 's' : ''}) and should arrive by ${arrivalDate.toDateString()}.`
  };
}

module.exports = {
  calculateDiscountPrice,
  calculateCartTotal,
  formatPrice,
  generateId,
  estimateDelivery
};
