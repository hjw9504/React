import {getIdpRedirect, rememberIdpRedirect, takeIdpRedirect} from "./idpRedirect";

afterEach(() => {
  sessionStorage.clear();
  jest.restoreAllMocks();
});

test("네이버 콜백에서 누락된 목적지는 한 번만 복원한다", () => {
  rememberIdpRedirect("naver", "/jungs-study");
  expect(getIdpRedirect(takeIdpRedirect("naver", null))).toBe(window.location.origin + "/jungs-study");
  expect(getIdpRedirect(takeIdpRedirect("naver", null))).toBe("/mypage");
});

test("콜백에 지정된 목적지를 우선하고 외부 주소를 거부한다", () => {
  rememberIdpRedirect("naver", "/mypage");
  expect(takeIdpRedirect("naver", "/jungs-study")).toBe("/jungs-study");
  expect(getIdpRedirect("//example.org")).toBe("/mypage");
  expect(getIdpRedirect("https://example.org")).toBe("/mypage");
});

test("다른 제공자 또는 만료된 로그인 목적지는 무시한다", () => {
  rememberIdpRedirect("naver", "/jungs-study");
  expect(takeIdpRedirect("google", null)).toBeNull();
  rememberIdpRedirect("naver", "/jungs-study");
  jest.spyOn(Date, "now").mockReturnValue(Date.now() + 601000);
  expect(takeIdpRedirect("naver", null)).toBeNull();
});
