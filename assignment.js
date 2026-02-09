function newPrice(currentPrice, discount) {
  if (
    typeof currentPrice !== "number" ||
    typeof discount !== "number" ||
    Number.isNaN(currentPrice) ||
    Number.isNaN(discount)
  ) {
    return "Invalid";
  }

  if (discount < 0 || discount > 100) {
    return "Invalid";
  }

  const discountedAmount = (currentPrice * discount) / 100;
  const newPriceValue = currentPrice - discountedAmount;

  return newPriceValue.toFixed(3);
}

function validOtp(otp) {
  if (typeof otp !== "string") {
    return "Invalid";
  }

  if (otp.length === 8 && otp.startsWith("ph-")) {
    return true;
  }

  return false;
}

function finalScore(omr) {
  if (
    typeof omr !== "object" ||
    omr === null ||
    Array.isArray(omr)
  ) {
    return "Invalid";
  }

  const { right, wrong, skip } = omr;

  if (
    typeof right !== "number" ||
    typeof wrong !== "number" ||
    typeof skip !== "number" ||
    Number.isNaN(right) ||
    Number.isNaN(wrong) ||
    Number.isNaN(skip)
  ) {
    return "Invalid";
  }

  const total = right + wrong + skip;

  if (total !== 100) {
    return "Invalid";
  }

  const score = right - (wrong * 0.5);

  return Math.round(score);
}

function gonoVote(array) {
  if (!Array.isArray(array)) {
    return "Invalid";
  }

  let haCount = 0;
  let naCount = 0;

  for (let i = 0; i < array.length; i += 1) {
    const v = array[i];

    if (v === "ha") {
      haCount += 1;
    } else if (v === "na") {
      naCount += 1;
    }
  }

  if (haCount > naCount) return true;
  if (haCount === naCount) return "equal";

  return false;
}

function analyzeText(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }

  const trimmed = str.trim();

  if (trimmed.length === 0) {
    return "Invalid";
  }

  const words = trimmed.split(/\s+/);

  let longest = "";

  for (let i = 0; i < words.length; i += 1) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }

  const withoutSpaces = str.replace(/\s+/g, "");
  const tokenCount = withoutSpaces.length;

  return { longwords: longest, token: tokenCount };
}
