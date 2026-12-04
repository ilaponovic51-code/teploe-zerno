function cafeVariants(item) {
  const base = { ...item, suffix: "", milk: "", shot: false };
  if (!["coffee", "tea"].includes(item.category)) return [base];
  const volume = Number.parseInt(item.size, 10);
  const larger = item.category === "tea" ? [600] : volume < 100 ? [90] : [300, 400].filter(size => size > volume);
  const milks = /капучино|латте|флэт уайт|мокка|раф/i.test(item.name) ? ["", "Овсяное молоко"] : [""];
  const shots = item.category === "coffee" ? [false, true] : [false];
  return [volume, ...larger].flatMap((size, index) => milks.flatMap((milk, dairy) =>
    shots.map(shot => ({
      ...base, milk, shot, size: size + " мл",
      price: item.price + index * 50 + dairy * 40 + Number(shot) * 50,
      suffix: index || dairy || shot ? "|" + [size, dairy, Number(shot)].join("-") : ""
    }))));
}