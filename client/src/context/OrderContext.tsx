import React, { createContext, useContext, useState } from 'react';
import { OrderModal } from '../components/OrderModal';

export interface OrderDraft {
  product?: string;
  diameter?: number;
  quantity?: number;
  unit?: 'kg' | 'tonna' | 'metr' | 'dona';
  region?: string;
  price?: number;
}

interface OrderCtx {
  openOrder: (draft?: OrderDraft) => void;
  closeOrder: () => void;
}

const OrderContext = createContext<OrderCtx>({
  openOrder: () => {},
  closeOrder: () => {},
});

export const useOrder = () => useContext(OrderContext);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [draft, setDraft] = useState<OrderDraft | null>(null);
  const [open, setOpen] = useState(false);

  const openOrder = (d?: OrderDraft) => {
    setDraft(d ?? {});
    setOpen(true);
  };

  const closeOrder = () => setOpen(false);

  return (
    <OrderContext.Provider value={{ openOrder, closeOrder }}>
      {children}
      <OrderModal
        open={open}
        onClose={closeOrder}
        initialDraft={draft}
      />
    </OrderContext.Provider>
  );
};
