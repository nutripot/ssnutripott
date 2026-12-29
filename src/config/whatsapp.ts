/**
 * SS NUTRIPOT - WhatsApp Order Configuration
 * The business owner's destination WhatsApp number is configured here.
 * Format: Country code without '+' followed by phone number (e.g. 919876543210 for India).
 */
export const BUSINESS_WHATSAPP_NUMBER = '919703629727';
export const BUSINESS_DISPLAY_PHONE = '+91 97036 29727';

export interface OrderCustomerDetails {
  fullName: string;
  mobileNumber: string;
  orderType: 'delivery' | 'takeaway';
  address?: string;
  villageTown?: string;
  district?: string;
  state?: string;
  pinCode?: string;
  instructions?: string;
}

export interface OrderItemSummary {
  name: string;
  quantity: number;
  pricePerItem: number;
  subtotal: number;
}

/**
 * Generates the WhatsApp message in the exact requested format:
 */
export function buildWhatsAppOrderMessage(
  customer: OrderCustomerDetails,
  items: OrderItemSummary[],
  totalAmount: number
): string {
  const itemsText = items
    .map((item, idx) => {
      return `${idx + 1}. ${item.name}\n   Quantity: ${item.quantity}\n   Price: ₹${item.subtotal}`;
    })
    .join('\n\n');

  const instructionsText = customer.instructions?.trim()
    ? customer.instructions.trim()
    : 'None';

  const orderTypeLabel =
    customer.orderType === 'takeaway'
      ? '🛍️ Takeaway / Counter Pickup'
      : '🚚 Doorstep Delivery';

  const addressSection =
    customer.orderType === 'takeaway'
      ? `Pickup Method:
Counter Pickup at SS NUTRIPOT Farm Hub`
      : `Delivery Address:
${customer.address || ''}
${customer.villageTown ? `Village/Town: ${customer.villageTown}` : ''}
${customer.district ? `District: ${customer.district}` : ''}
${customer.state ? `State: ${customer.state}` : ''}
${customer.pinCode ? `PIN Code: ${customer.pinCode}` : ''}`.trim();

  return `NEW ORDER – HARVEST BASKET

Order Type: ${orderTypeLabel}

Customer Details:
Name: ${customer.fullName}
Phone: ${customer.mobileNumber}

${addressSection}

ORDER DETAILS:

${itemsText}

Total Order Amount: ₹${totalAmount}

Additional Instructions:
${instructionsText}

Please confirm this order.`;
}

/**
 * Generates the WhatsApp Click-to-Chat URL
 */
export function buildWhatsAppUrl(
  customer: OrderCustomerDetails,
  items: OrderItemSummary[],
  totalAmount: number,
  phoneNumber: string = BUSINESS_WHATSAPP_NUMBER
): string {
  const message = buildWhatsAppOrderMessage(customer, items, totalAmount);
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
