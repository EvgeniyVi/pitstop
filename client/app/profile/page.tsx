'use client';

import { useUsers } from '@/hooks/use-users';

export default function ProfilePage() {
  const { data: users, isPending, isError, error, isFetching } = useUsers();
  console.log(users);
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      {/* Шапка профиля */}
      <section className="flex flex-col gap-4 rounded-xl border p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          {/* Аватар */}
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border text-lg font-semibold">
            {/* Инициалы или <img> */}
            PS
          </div>

          <div>
            <h1 className="text-2xl font-bold">Имя пользователя</h1>
            <p className="text-sm opacity-75">user@example.com</p>
            <span className="mt-1 inline-block rounded-md border px-2 py-0.5 text-xs">
              Статус аккаунта / Роль
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-lg border px-4 py-2 text-sm font-medium">
            Редактировать профиль
          </button>
          <button type="button" className="rounded-lg border px-4 py-2 text-sm font-medium">
            Выйти
          </button>
        </div>
      </section>

      {/* Основная информация и краткая сводка */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {/* Детали аккаунта */}
        <section className="rounded-xl border p-6 md:col-span-2">
          <h2 className="text-lg font-semibold">Данные аккаунта</h2>

          <dl className="mt-4 divide-y text-sm">
            <div className="flex justify-between py-3">
              <dt className="opacity-70">Имя</dt>
              <dd className="font-medium">—</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="opacity-70">Email</dt>
              <dd className="font-medium">—</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="opacity-70">ID пользователя</dt>
              <dd className="font-mono text-xs">—</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="opacity-70">Дата регистрации</dt>
              <dd className="font-medium">—</dd>
            </div>
          </dl>
        </section>

        {/* Сводка по гаражу / сессии */}
        <section className="rounded-xl border p-6">
          <h2 className="text-lg font-semibold">Сводка</h2>

          <div className="mt-4 space-y-3 text-sm">
            <div className="rounded-lg border p-3">
              <div className="opacity-70">Авто в гараже</div>
              <div className="mt-1 text-xl font-bold">0</div>
            </div>

            <div className="rounded-lg border p-3">
              <div className="opacity-70">Активная сессия</div>
              <div className="mt-1 font-medium">Подтверждена</div>
            </div>
          </div>
        </section>
      </div>

      {/* Безопасность / Сессии */}
      <section className="mt-6 rounded-xl border p-6">
        <h2 className="text-lg font-semibold">Безопасность и сессии</h2>
        <p className="mt-1 text-sm opacity-75">
          Здесь можно вывести список активных сессий или смену пароля.
        </p>

        <div className="mt-4 rounded-lg border p-4 text-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Текущее устройство / браузер</p>
              <p className="text-xs opacity-70">Последняя активность: —</p>
            </div>
            <button type="button" className="rounded-lg border px-3 py-1.5 text-xs font-medium">
              Завершить сессию
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
