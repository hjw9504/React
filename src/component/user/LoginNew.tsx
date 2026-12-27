import {useEffect, useState} from "react";
import {Link, useSearchParams} from "react-router-dom";
import cookie from "react-cookies";
import {getIdpRedirect, rememberIdpRedirect} from "../../utils/idpRedirect";
import kakaoIcon from "../../assets/providers/kakao.svg";
import naverIcon from "../../assets/providers/naver.png";
import googleIcon from "../../assets/providers/google.png";

const providers = [
  {id: "kakao", name: "카카오", icon: kakaoIcon},
  {id: "naver", name: "네이버", icon: naverIcon},
  {id: "google", name: "구글", icon: googleIcon},
];

export default function Login() {
  const [userId, setUserId] = useState("");
  const [userPw, setUserPw] = useState("");
  const [isLoginFail, setIsLoginFail] = useState(false);
  const [params] = useSearchParams();
  const redirect = params.get("redirect");

  const startIdpLogin = (provider: string) => {
    rememberIdpRedirect(provider, redirect);
    const redirectUri = encodeURIComponent(window.location.origin);
    window.location.href = `${process.env.REACT_APP_AUTH_SERVER}/oauth/${provider}?redirectUri=${redirectUri}`;
  };

  useEffect(() => {
    const accessToken = cookie.load("accessToken");
    if (accessToken !== undefined) {
      window.location.replace(getIdpRedirect(redirect));
    }

    const timer = setTimeout(() => {
      setIsLoginFail(false);
    }, 2000);
    return () => {
      clearTimeout(timer);
    };
  }, [isLoginFail, redirect]);

  const onHandleData = (response: any) => {
    setCookie("accessToken", response["access_token"]);
    setCookie("refreshToken", response["refresh_token"]);
    setCookie("name", response["name"]);
    setCookie("memberId", response["member_id"]);
    setCookie("role", response["role"]);
    setCookie("userId", response["user_id"]);
    window.location.replace(getIdpRedirect(redirect));
  };

  const setCookie = (cookieName: string, cookieValue: String) => {
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 60);
    cookie.save(cookieName, cookieValue, {
      path: "/",
      expires,
    });
  };

  const onSignIn = async () => {
    try {
      const data = {
        user_id: userId,
        user_pw: userPw,
      };
      await fetch(`/api/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((res) => {
          if (res.error_code === 0) {
            onHandleData(res.result_data);
          } else {
            setIsLoginFail(true);
          }
        });
    } catch (err) {
      console.log(err);
    }
  };

  const saveUserId = (event: any) => {
    setUserId(event.target.value);
  };

  const saveUserPw = (event: any) => {
    setUserPw(event.target.value);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-100 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* 카드 */}
      <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
        {/* 상단 로고 영역 */}
        <div className="flex flex-col items-center justify-center py-10 px-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-700 dark:to-gray-800">
          {/* 아이콘 */}
          <div className="bg-gradient-to-br from-rose-300 to-orange-300 rounded-2xl p-3 mb-3 shadow-md">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 14.2a7.2 7.2 0 0 1-6-3.22c.03-1.99 4-3.08 6-3.08s5.97 1.09 6 3.08a7.2 7.2 0 0 1-6 3.22z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black tracking-widest bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            JUNGS
          </h1>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1 tracking-wider">
            친구들과 순간을 공유하세요
          </p>
        </div>

        <div className="px-7 py-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSignIn();
            }}
            className="space-y-3"
          >
            {/* 아이디 입력 */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </span>
              <input
                type="text"
                placeholder="아이디"
                value={userId}
                onChange={saveUserId}
                required
                className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500 transition-all duration-200"
                style={{"--tw-ring-color": "#dc2743"} as any}
              />
            </div>

            {/* 비밀번호 입력 */}
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                </svg>
              </span>
              <input
                type="password"
                placeholder="비밀번호"
                value={userPw}
                onChange={saveUserPw}
                required
                className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-500 transition-all duration-200"
              />
            </div>

            {isLoginFail && (
              <p className="text-red-500 text-xs text-center">
                아이디 또는 비밀번호가 올바르지 않습니다.
              </p>
            )}

            {/* 로그인 버튼 */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-300 to-orange-300 hover:from-rose-400 hover:to-orange-400 text-white font-bold py-3 rounded-xl text-sm transition-all duration-300 active:scale-95 shadow-md mt-1"
            >
              로그인
            </button>
          </form>

          {/* 비밀번호 찾기 */}
          <p className="text-center text-xs text-gray-400 mt-3">
            <Link
              to="/reset/password"
              className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
            >
              비밀번호를 잊으셨나요?
            </Link>
          </p>

          {/* 구분선 */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-xs text-gray-400 font-semibold tracking-widest">
              OR
            </span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* 소셜 로그인 */}
          <div className="flex justify-center gap-5">
            {providers.map(({id, name, icon}) => (
              <div key={id} className="flex flex-col items-center gap-1.5">
                <button
                  type="button"
                  aria-label={`${name}로 로그인`}
                  title={`${name}로 로그인`}
                  onClick={() => startIdpLogin(id)}
                  className="rounded-full shadow-md transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
                >
                  <img src={icon} alt="" width="48" height="48" />
                </button>
                <span className="text-xs text-gray-400 font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 하단 회원가입 */}
        <div
          className="py-4 border-t border-gray-100 dark:border-gray-700 text-center"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            계정이 없으신가요?{" "}
            <Link
              to="/terms"
              className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
            >
              가입하기
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
