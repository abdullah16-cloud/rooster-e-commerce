export function formatPKR(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`;
}

export function buildWhatsAppOrderUrl(whatsappBaseUrl, formData, cartItems, subtotal) {
  const lines = [
    '*ROOSTERS RESTAURANT — DEMO ORDER*',
    '--------------------------------',
    `*Customer:* ${formData.name.trim()}`,
    `*Phone:* ${formData.phone.trim()}`,
    `*Delivery Address:* ${formData.address.trim()}`,
  ];

  if (formData.instructions.trim()) {
    lines.push(`*Order Notes:* ${formData.instructions.trim()}`);
  }

  lines.push('', '*Order Items:*');

  cartItems.forEach((item, index) => {
    const unitPrice = item.unitPrice;
    const lineTotal = unitPrice * item.quantity;
    lines.push(`${index + 1}. ${item.quantity}x ${item.name} — ${formatPKR(lineTotal)}`);

    const details = [];
    if (item.isMealUpgrade) {
      details.push('Meal Upgrade (+Fries & Drink, +Rs. 200)');
    }
    if (item.sauce) {
      details.push(`Sauce: ${item.sauce}`);
    }
    if (item.instructions) {
      details.push(`Note: ${item.instructions}`);
    }
    if (details.length > 0) {
      lines.push(`   _${details.join(' | ')}_`);
    }
  });

  lines.push(
    '',
    '--------------------------------',
    `*Total Amount:* ${formatPKR(subtotal)}`,
    '',
    '_Note: This is a demo online order. Please confirm availability & delivery with the customer._'
  );

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `${whatsappBaseUrl}?text=${encodedMessage}`;
}
