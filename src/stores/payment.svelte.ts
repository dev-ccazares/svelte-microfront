import type { Contact, PaymentData } from '../types';

function createPaymentStore() {
  let selectedContact = $state<Contact | null>(null);
  let pendingAmount = $state<string>('');
  let paymentData = $state<PaymentData | null>(null);

  return {
    get selectedContact() {
      return selectedContact;
    },
    get pendingAmount() {
      return pendingAmount;
    },
    get paymentData() {
      return paymentData;
    },
    setSelectedContact(contact: Contact | null) {
      selectedContact = contact;
    },
    setPendingAmount(amount: string) {
      pendingAmount = amount;
    },
    setPaymentData(data: PaymentData | null) {
      paymentData = data;
    },
    reset() {
      selectedContact = null;
      pendingAmount = '';
      paymentData = null;
    },
  };
}

export const paymentStore = createPaymentStore();
