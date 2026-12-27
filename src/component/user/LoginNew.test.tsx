import {render, screen, within} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import Login from "./LoginNew";

test("간편 로그인 버튼에 제공자별 이름과 48px 아이콘을 표시한다", () => {
  render(<MemoryRouter><Login /></MemoryRouter>);

  for (const [name, file] of [
    ["카카오", "kakao.svg"],
    ["네이버", "naver.png"],
    ["구글", "google.png"],
  ]) {
    const button = screen.getByRole("button", {name: name + "로 로그인"});
    const icon = within(button).getByAltText("");
    expect(icon).toHaveAttribute("src", file);
    expect(icon).toHaveAttribute("width", "48");
    expect(icon).toHaveAttribute("height", "48");
  }
});
