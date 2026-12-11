// // useState: 값이 변경되면 화면을 부분 갱신하는 "상태" 변수를 만드는 함수
// // Hook: React 프로세스 중간 가로채기하는 기능  use____
// import { useState } from "react";

// export default function App() {
//   // useState 문법
//   // const [변수, 변수를 변경하는 함수명] = useState(초기값);
//   const [count, setCount] = useState(0); // 선언 또는 정의
//   return (
//     <div className="m-3">
//       {/* 현재 count 값 표시 */}
//       <h1>카운트 : {count}</h1>
//       {/* 버튼 클릭하면 setCount 함수로 count 변수를 +1 => hook => 화면은 부분 갱신 */}
//       <button
//         className="rounded border px-3 py-1 hover:bg-blue-500"
//         onClick={() => setCount(count + 1)}
//       >
//         {" "}
//         +1 증가{" "}
//       </button>
//       <button
//         className="rounded border px-3 py-1 hover:bg-red-500"
//         onClick={() => setCount(count - 1)}
//       >
//         {" "}
//         -1 감소
//       </button>
//     </div>
//   );
// }

//---------------------------------------------------------------------------------------------------
// // 컴포넌트: 반복되는 로직, 재사용 가능한 용도(대문자로 시작)
// function Menu() {
//   return (
//     <div>
//       <h2>아메리카노</h2>
//       <p>3,000원</p>
//     </div>
//   );
// }

// // App 컴포넌트
// export default function App() {
//   return (
//     <div>
//       <Menu />
//       <Menu />
//       <Menu />
//     </div>
//   );
// }
//메뉴 데이터 가져오기
// import { menus } from "./data";

// Hook 가져오기
import { useState, useEffect } from "react";
// 폼 제출(Form Submit)용 이벤트 타입
import type { SubmitEvent } from "react";
//메뉴 카드 컴포넌트
import MenuCard from "./components/MenuCard";
//타입 가져오기
import type { Menu } from "./lib/cafetypes";
// 커스텀 훅
import { useCart } from "./hooks/useCart";
// import { menus } from "./data/menus";
import { CustomerInfo } from "./components/CustomerInfo";

// // 아래 KANT-CART 대문자로 쓰는 이유? 변하지 않는 상수다 라는 뜻
// const KANT_CART = "kant-cart";

function App() {
  // // 장바구니 상태 (처음에 빈 배열)
  // // const [T변수, setMethod] useState<T>(초기값);
  // const [cart, setCart] = useState<CartItem[]>(() => {
  //   // 로컬 스토리지에서 데이터 로딩 (실제로는 DB 접속하나, 현재 DB가 없기때문에 로컬 스토리지에서 진행)
  //   const saveCart = localStorage.getItem(KANT_CART);
  //   return saveCart ? JSON.parse(saveCart) : [];
  // });

  // 카트의 내용이 변경될 때 마다 특정 작업을 호출
  // // useEffect(함수, [배열]);
  // useEffect(() => {
  //   try {
  //     // 배열 -> JSON 문자열로 변경 후 저장
  //     localStorage.setItem(KANT_CART, JSON.stringify(cart));
  //   } catch (error) {
  //     // 오류 발생 여부 확인
  //     console.warn("저장 실패", error);
  //   } finally {
  //     // 반두시 정리하고 나가야 하는 로직
  //     // 로직 2
  //   }
  // }, [cart]);

  // // 방법 1
  // function addMenu(menu: Menu) {
  //   setCart((prev) => {
  //     // 결과값을 저장할 별도의 배열 선언(prev 건드리지 않는다.)
  //     const next: CartItem[] = [];
  //     // 이미 담긴 메뉴인지 여부
  //     let found = false;
  //     // 기존 장바구니에서 하나씩 꺼내서 새 배열에 옮김
  //     for (const item of prev) {
  //       if (item.menu.id === menu.id) {
  //         // 같은 메뉴인 경우 quantity +1
  //         next.push({ menu: item.menu, quantity: item.quantity + 1 });
  //         found = true;
  //       } else {
  //         next.push(item);
  //       }
  //     }
  //     // for 끝까지 순회한 후 검색값이 없으면 found === false
  //     if (!found) {
  //       next.push({ menu: menu, quantity: 1 });
  //     }

  //     return next;
  //   });
  // }

  // 방법 2
  // MenuCard의 onAdd  함수(이벤트) 호출되면 자동으로 호출할 함수
  // 메뉴 담기: 이전에 담긴 메뉴가 있으면 수량을 +1, 없으면 새로 추가
  // function addMenu(menu: Menu) {
  //   setCart((prev) => {
  //     // 이전에 담긴 메뉴가 있는지 확인
  //     const exists = prev.some((item) => item.menu.id === menu.id);
  //     if (exists) {
  //       return prev.map((item) =>
  //         item.menu.id === menu.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item,
  //       );
  //     }
  //     // 처음 담은 메뉴
  //     return [...prev, { menu, quantity: 1 }];
  //   });
  // }

  // -----------------------------------------------------------------
  // 방법 1. 합계 금액 계산 : reduce
  // const total = cart.reduce(
  //   (sum, item) => sum + item.menu.price * item.quantity,
  //   0,
  // );

  // 방법 2.  합계 금액 계산 : for문
  // let total: number = 0;
  // for (const item of cart) {
  //   total = total + item.menu.price * item.quantity;
  // }

  // // 방법 3. 합계 금액 계산: index
  // let total: number = 0;
  // for (let i: number = 0; i < cart.length; i++) {
  //   const item: CartItem = cart[i];
  //   total = total + item.menu.price * item.quantity;
  // }

  const { cart, addMenu, total, clearCart } = useCart();

  // =========================================================
  // 서버로부터 메뉴 로딩
  const [remoteMenus, setRemoteMenus] = useState<Menu[]>([]);
  // 로딩 진행 중 상태
  const [loading, setLoading] = useState(true);
  // 오류 메시지 상태
  const [error, setError] = useState("");

  // 화면 처음 랜더링 될 때 실행
  useEffect(() => {
    // 메뉴를 불러오는 로직: 비동기 함수(async / await)
    async function load() {
      try {
        // 파이썬 서버에 munus.json 요청
        const res = await fetch("/api/menus.json", { cache: "no-store" });
        // 응답 코드가 코드 200이 아닌지 확인
        if (!res.ok) throw new Error(`메뉴 요청 실패 (${res.status})`);
        // 응답 JSON 객체 배열로 변환
        const data: Menu[] = await res.json();
        setRemoteMenus(data);
      } catch (e) {
        // 파이썬 서버에서 로딩 실패 했을 경우 public 폴더에 있는 JSON 로딩
        // public 폴더 빌드 시, 그대로 배포
        // /public/menus.json /menus.json
        const localDB = await fetch("/menus.json", { cache: "no-store" });
        // JSON 문자열을 객체 배열로 변환
        const localData: Menu[] = await localDB.json();
        setRemoteMenus(localData);

        //setRemoteMenus(menus);

        // 오류 메시지 출력
        setError(e instanceof Error ? e.message : "알 수 없는 오류");
      } finally {
        setLoading(false);
      }
    }

    // 함수 실행
    load();
  }, []);

  // =====================================================
  // 검색어 상태 정의
  const [query, setQuery] = useState("");
  // 검색어가 포함된 메뉴만 필터링 처리
  const filtered = remoteMenus.filter((menu) =>
    menu.name.includes(query.trim()),
  );
  // =====================================================

  // 주문 기능
  // 주문자 이름 상태 정의
  const [customer, setCustomer] = useState("");

  // 주문 폼 제출 처리
  function submitOrder(e: SubmitEvent<HTMLFormElement>) {
    // 화면 갱신 동작 금지
    e.preventDefault();
    // 이름이 입력하지 않았거나, 장바구니(cart)가 비어있는 경우
    // if (!customer.trim() || cart.length === 0) return;
    if (cart.length === 0) {
      alert("장바구니가 비었습니다.");
      return;
    }

    // 주문완료되면 장바구니 비우기
    clearCart();

    // todo: 백앤드 서버에 데이터 전송
    // 확인 메시지 출력
    alert(`${customer}님, 주문이 완료되었습니다.`);
  }

  return (
    <main>
      <div className="min-h-screen bg-stone-100 text-stone-800">
        {/* 상단 헤더: 가게 이름과 페이지 제목 */}
        <header className="bg-stone-900 px-6 py-5 text-white">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-semibold tracking-widest text-amber-300">
              KANT CAFE
            </p>
            <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
          </div>
          <div>
            <CustomerInfo />
          </div>
        </header>

        {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
        <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
          {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
          <div className="lg:col-span-2">
            {/* 검색창: 입력값을 query 상태에 연결  */}
            <input
              className="mb-4 border rounded-xl border-stone-300 p-1 w-full"
              placeholder="메뉴 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {/* 데이터 로딩 여부 표시 */}
            {loading && <p>불러오는 중 ... </p>}
            {error && <p>{error}</p>}

            {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
            <section className="grid gap-4 sm:grid-cols-2">
              {/* 메뉴 카드 1장 */}
              {filtered.map((menu, i) => (
                <MenuCard key={i} menu={menu} onAdd={addMenu} />
              ))}
            </section>
          </div>

          {/* 오른쪽 1칸: 장바구니 */}
          <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold"> 🧺장바구니</h2>
            {/* 비어있을 경우 안내 문구 */}
            {cart.length === 0 && <p>장바구니가 비어있습니다.</p>}
            {cart.map((item) => (
              <p key={item.menu.id}>
                {item.menu.name} x {item.quantity}
              </p>
            ))}
            {/* 합계 금액 */}
            <p className="mt-2 font-bold pt-4 border-t">
              합계: {total.toLocaleString()}원
            </p>

            {/* 장바구니 비우기 */}
            <button
              onClick={clearCart}
              disabled={cart.length === 0}
              className="cursor-pointer mt-3 text-stone-500 underline disabled:opacity-40"
            >
              장바구니 비우기
            </button>

            {/* 폼태그 */}
            <form onSubmit={submitOrder}>
              <input
                className="border rounded-xl border-stone-500 mt-4 p-2 flex-1 min-w-0"
                placeholder="이름"
                required
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              />
              <button
                disabled={cart.length === 0}
                className="border rounded-lg px-3 py-2 m-1 bg-stone-500 text-white disabled:opacity-60"
              >
                주문하기
              </button>
            </form>
          </aside>
        </main>
      </div>
    </main>
  );
}

export default App;
