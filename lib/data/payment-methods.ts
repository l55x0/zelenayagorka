import type { PaymentMethod } from "@/types";

export const paymentMethods: PaymentMethod[] = [
  {
    id: "prepayment",
    title: "Предоплата",
    description:
      "Размер предоплаты подтверждает менеджер при бронировании. TODO: финальные условия от заказчика.",
    icon: "Wallet",
  },
  {
    id: "on-check-in",
    title: "Оплата при заселении",
    description: "Оставшаяся сумма вносится при заселении после подтверждения менеджером.",
    icon: "Banknote",
  },
  {
    id: "cash-office",
    title: "Наличные в офисе",
    description: "TODO: адрес офиса в Екатеринбурге, режим работы и условия внесения наличных.",
    icon: "MapPin",
  },
  {
    id: "transfer",
    title: "Перевод",
    description: "TODO: реквизиты и финальный способ перевода от заказчика.",
    icon: "ArrowLeftRight",
  },
];
