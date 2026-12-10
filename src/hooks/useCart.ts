// useState, useEffect
import { useState, useEffect } from "react";
import type { CartItem, Menu } from "../lib/cafetypes";

// Context에서 사용할 타입
export type CartStore = {
  cart: CartItem[];
  total: number;
  addMenu: (menu: Menu) => void;
  clearCart: () => void;
};

// 장바구니 로딩
const KANT_CART: string = "kant-cart";

function loadCart(): CartItem[] {
  const savedCart = localStorage.getItem(KANT_CART);
  return savedCart ? JSON.parse(savedCart) : [];
}

// 장바구니 커스텀 훅
export function useCart(): CartStore {
  // 장바구니 상태 초기화
  const [cart, setCart] = useState<CartItem[]>(loadCart);

  // 카트 변경시 저장 기능
  useEffect(() => {
    try {
      // 배열객체 => JSON 문자열 변경 => 저장 (웹브라우저의 저장 공간(SandBox 영역))
      localStorage.setItem(KANT_CART, JSON.stringify(cart));
    } catch (e) {
      console.warn("저장 실패", e);
    }
  }, [cart]);

  // 메뉴 추가 기능
  // 메뉴 담기: 이전에 담긴 메뉴가 있으면 수량을 +1, 없으면 새로 추가
  function addMenu(menu: Menu) {
    setCart((prev) => {
      // 이전에 담긴 메뉴가 있는지 확인
      const exists = prev.some((item) => item.menu.id === menu.id);
      if (exists) {
        return prev.map((item) =>
          item.menu.id === menu.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // 처음 담은 메뉴
      return [...prev, { menu, quantity: 1 }];
    });
  }

  // 장바구니 비우기
  function clearCart() {
    setCart([]); // 빈 배열로 교체
  }

  // 합계 금액 계산 : reduce
  const total = cart.reduce(
    (sum, item) => sum + item.menu.price * item.quantity,
    0,
  );

  return { cart, addMenu, total, clearCart };
}
