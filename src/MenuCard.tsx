// 메뉴 카드 컴포넌트 (Component)
import type { Menu } from "./types";

// 이 컴포넌트가 받는 props 정의
type Props = {
  // 메뉴 정보
  menu: Menu;
  onAdd: (menu: Menu) => void;
};

export default function MenuCard({ menu }: Props) {
  // 카드 디자인
  // JSX(Javacript XML) 문법을 사용할 수 있는 tsx 확장자일 때 사용할 수 있다. (ts는 안됨!)
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      {/* 메뉴 그림 */}
      <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
        {menu.category === "coffee" ? "☕" : "🍵"}
      </div>
      {/* 메뉴 이름은 {name} 변수로 출력 */}
      <h2 className="text-xl font-bold"> {menu.name} </h2>
      <p className="mt-2 text-stone-500"> {menu.price.toLocaleString()}원</p>
      {/* 장바구니 담기 버튼 */}
      <button
        className="cursor-pointer mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
        onClick={() => setCount((prev) => prev + 1)}
      >
        담기 X({count})
      </button>
      <button
        className="cursor-pointer mt-4 w-full rounded-xl bg-red-500 p-3 font-semibold text-white hover:bg-red-700"
        onClick={() => setCount((prev) => Math.max(0, prev - 1))}
      >
        빼기 X({count})
      </button>
    </article>
  );
}
