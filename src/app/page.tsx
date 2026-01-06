import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0f172a] text-slate-200 selection:bg-teal-300 selection:text-teal-900">
      {/* Background Gradient */}
      <div className="fixed inset-0 z-[-1] bg-[radial-gradient(circle_at_50%_0%,_#1e293b_0%,_#0f172a_100%)]" />

      <main className="mx-auto flex max-w-5xl flex-col px-6 py-12 md:px-12 md:py-24 lg:flex-row lg:justify-between lg:gap-8">
        {/* Left Side: Sticky Intro */}
        <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
          <div>
            <div className="mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-slate-700 shadow-2xl transition-transform hover:scale-105">
              <div className="flex h-full w-full items-center justify-center bg-slate-800 text-6xl">
                👤
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
              Dương Anh Đào
            </h1>
            <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-100 sm:text-xl">
              Software Engineer & React Developer
            </h2>
            <p className="mt-4 max-w-xs leading-normal text-slate-400">
              Tôi xây dựng các sản phẩm digital tinh tế, dễ tiếp cận và hiệu suất cao.
            </p>

            <nav className="mt-16 hidden lg:block">
              <ul className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                <li>
                  <a href="#about" className="group flex items-center py-3 active">
                    <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200"></span>
                    <span className="text-slate-500 transition-all group-hover:text-slate-200">Giới thiệu</span>
                  </a>
                </li>
                <li>
                  <a href="#experience" className="group flex items-center py-3">
                    <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200"></span>
                    <span className="text-slate-500 transition-all group-hover:text-slate-200">Kinh nghiệm</span>
                  </a>
                </li>
                <li>
                  <a href="#projects" className="group flex items-center py-3">
                    <span className="mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200"></span>
                    <span className="text-slate-500 transition-all group-hover:text-slate-200">Dự án</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex items-center gap-5 text-2xl text-slate-400">
            <a href="#" className="hover:text-slate-100"><span className="sr-only">GitHub</span>🐙</a>
            <a href="#" className="hover:text-slate-100"><span className="sr-only">LinkedIn</span>🔗</a>
            <a href="#" className="hover:text-slate-100"><span className="sr-only">Facebook</span>👤</a>
          </div>
        </header>

        {/* Right Side: Content */}
        <div className="pt-24 lg:w-1/2 lg:py-24">
          <section id="about" className="mb-24 scroll-mt-16 md:mb-36 lg:mb-36 lg:scroll-mt-24">
            <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0 font-bold uppercase tracking-widest text-slate-200">
              Giới thiệu
            </div>
            <div className="text-slate-400 leading-relaxed">
              <p className="mb-4">
                Chào mừng bạn đến với trang cá nhân của tôi. Tôi là <span className="text-slate-200 font-medium">Dương Anh Đào</span>, một lập trình viên đam mê kiến tạo những trải nghiệm người dùng tuyệt vời trên web.
              </p>
              <p className="mb-4">
                Hiện tại tôi đang tập trung vào phát triển ứng dụng với <span className="text-slate-200 font-medium">React, Next.js và TypeScript</span>. Tôi luôn nỗ lực học hỏi để áp dụng những công nghệ mới nhất vào công việc của mình.
              </p>
              <p>
                Khi không ngồi trước màn hình code, tôi thường dành thời gian để nghiên cứu thiết kế hoặc tham gia các hoạt động cộng đồng công nghệ.
              </p>
            </div>
          </section>

          <section id="experience" className="mb-24 scroll-mt-16 md:mb-36 lg:mb-36 lg:scroll-mt-24">
            <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0 font-bold uppercase tracking-widest text-slate-200">
              Kinh nghiệm
            </div>
            <div className="flex flex-col gap-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                  2023 — Hiện tại
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-200">
                    <div>
                      <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300  group/link text-base" href="#">
                        <span>Frontend Developer — Freelance</span>
                      </a>
                    </div>
                  </h3>
                  <p className="mt-2 text-sm leading-normal text-slate-400">
                    Xây dựng và bảo trì các thành phần giao diện người dùng cho nhiều dự án web khác nhau. Tối ưu hóa hiệu suất ứng dụng và đảm bảo tính đáp ứng trên mọi thiết bị.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    <li className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">React</li>
                    <li className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">Next.js</li>
                    <li className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">Tailwind CSS</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="projects" className="mb-24 scroll-mt-16 md:mb-36 lg:mb-36 lg:scroll-mt-24">
            <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0 font-bold uppercase tracking-widest text-slate-200">
              Dự án
            </div>
            <div className="flex flex-col gap-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="z-10 sm:col-span-8">
                  <h3 className="font-medium leading-snug text-slate-200 text-base">
                    Portfolio Website
                  </h3>
                  <p className="mt-2 text-sm leading-normal text-slate-400">
                    Website giới thiệu bản thân được xây dựng với Next.js và Tailwind CSS, tập trung vào thiết kế tối giản và trải nghiệm người dùng mượt mà.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
            <p>
              Được thiết kế và lập trình bởi <span className="text-slate-300">Dương Anh Đào</span>. Xây dựng với Next.js, Tailwind CSS và triển khai trên Vercel.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
