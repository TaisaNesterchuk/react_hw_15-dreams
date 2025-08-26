export default function HomePage() {
  return (
    <div className="flex flex-col justify-center items-center min-h-[calc(100vh-80px)] bg-gray-100">
      <h2 className="mt-4 text-3xl text-gray-700 text-center max-w-[600px]">
        Вітаємо у <span className="font-semibold">Планувальнику мрій</span><br />
      </h2>
      <div className="w-[700px] h-[400px] rounded-3xl overflow-hidden shadow-lg mt-6">
        <img
          src="https://s.tmimgcdn.com/scr/800x500/380200/nadihaucij-fon-14400x8100-pikseliv-iz-povidomlennam-pro-zdijsnenna-mrij_380216-original.png"
          alt="img"
          className="w-full h-full object-cover rounded-3xl"
        />
      </div>


    </div>
  )
}
