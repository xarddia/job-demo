// Правила расчёта цены
const rub = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";

function validArea(area) {
  return /^\d+$/.test(area) && Number(area) >= 1 && Number(area) <= 100000;
}

// exact: true, если цена посчитана по площади, иначе это «от»
function price(service, area) {
  if (!service.rate || !validArea(area)) return {sum: service.min, exact: false};
  const byArea = Math.ceil(Number(area) * service.rate / 100) * 100;
  return {sum: Math.max(service.min, byArea), exact: true};
}
