import {fireEvent, render, screen} from "@testing-library/react";
import {MemoryRouter, Route, Routes} from "react-router-dom";
import IdpResult from "./IdpResult";
import Terms from "./Terms";

const originalFetch = global.fetch;
const request = jest.fn();
const ok = (result_data: unknown) => ({ok: true, json: async () => ({error_code: 0, result_data})});

function mount(query: string) {
  global.fetch = request;
  window.history.replaceState(null, "", "/sns/idp/result?" + query);
  render(
    <MemoryRouter initialEntries={["/idp/result"]}>
      <Routes>
        <Route path="/idp/result" element={<IdpResult />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/login" element={<p>로그인</p>} />
      </Routes>
    </MemoryRouter>
  );
}

afterEach(() => {
  global.fetch = originalFetch;
  request.mockReset();
  sessionStorage.clear();
  window.history.replaceState(null, "", "/");
});

test.each(["kakao", "google", "naver"])("%s 콜백에서 state를 먼저 검증한다", async id => {
  request.mockResolvedValueOnce(ok({idp_type: id, idp_user_id: "123"}))
    .mockResolvedValueOnce(ok(false));
  mount("idp_type=" + id + "&state=a%2Bb");
  await screen.findByText("전체 동의");
  expect(window.location.search).toBe("");
  expect(request.mock.calls.map(([url, init]) => [url, JSON.parse(init.body)])).toEqual([
    ["/api/oauth/token/verify/" + id, {state: "a+b"}],
    ["/api/oauth/check/idp/register", {state: "a+b", idpType: id}],
  ]);
  const body = {state: "a+b", idpType: id};
  expect(JSON.parse(sessionStorage.getItem("idp_pending")!)).toMatchObject(body);

  fireEvent.click(screen.getByText("전체 동의"));
  fireEvent.click(screen.getByText(/동의하고 시작하기/));
  fireEvent.change(screen.getByPlaceholderText("실명을 입력해주세요"), {target: {value: "홍길동"}});
  fireEvent.change(screen.getByPlaceholderText("example@email.com"), {target: {value: "test@example.com"}});
  request.mockResolvedValueOnce(ok(true)).mockResolvedValueOnce({json: async () => ({error_code: 1})});
  fireEvent.click(screen.getByText(/가입 완료/));
  await screen.findByText("회원가입에 실패했습니다. 다시 시도해주세요.");
  expect(request.mock.calls.slice(2).map(([url, init]) => [url, JSON.parse(init.body)])).toEqual([
    ["/api/user/idp/register", {...body, name: "홍길동", email: "test@example.com"}],
    ["/api/user/idp/login", body],
  ]);
});

test.each(["idp_token=legacy", "state=null", "state=a&state=b", "state=a&idp_token=b"])(
  "잘못된 콜백은 서버에 보내지 않는다 (%s)", async query => {
    mount("idp_type=kakao&" + query);
    await screen.findByText("로그인");
    expect(request).not.toHaveBeenCalled();
    expect(window.location.search).toBe("");
  }
);
