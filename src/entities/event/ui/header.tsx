import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-gray-900">Result School</h1>
            </div>
          </Link>

          <nav className="flex space-x-4 items-center">
            {session ? (
              <>
                <span className="text-gray-700">
                  Привет, {session.user?.name}
                </span>
                <Link
                  href="/events/create"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  Создать событие
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-gray-500 hover:text-gray-700 text-sm font-medium"
                >
                  Выйти
                </button>
              </>
            ) : (
              <button
                onClick={() => signIn()}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Войти
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
