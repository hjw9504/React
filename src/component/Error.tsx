import React from "react";
import {HomeIcon} from "@heroicons/react/24/outline";
import {Link} from "react-router-dom";
import lostGhost from "./lost-ghost.svg";

export default function NotFoundPage(): JSX.Element {
  return (
    <main className="flex min-h-screen min-h-[100svh] flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-white to-orange-50 px-5 py-10 text-center dark:from-gray-900 dark:via-gray-900 dark:to-stone-900">
      <img
        src={lostGhost}
        alt=""
        width="600"
        height="300"
        className="w-full max-w-xl"
      />
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:mt-6 sm:text-4xl">
        <span className="sr-only">404 오류 </span>
        페이지를 찾을 수 없어요
      </h1>
      <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300 sm:text-base sm:leading-7">
        주소가 잘못되었거나 페이지가 이동했어요.
        <br />
        입력한 주소를 다시 확인해 주세요.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-orange-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:shadow-rose-500/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 motion-safe:hover:-translate-y-1"
      >
        <HomeIcon aria-hidden="true" className="h-5 w-5" />
        홈으로 돌아가기
      </Link>
    </main>
  );
}
