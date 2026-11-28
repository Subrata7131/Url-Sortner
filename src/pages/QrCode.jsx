function QrCode() {
  return (
    <section class="w-full max-w-4xl border border-white/20 mt-8 sm:mt-12 flex flex-col lg:flex-row rounded-2xl bg-[#1b2432] overflow-hidden shadow-xl">
      {/* Input Side */}
      <div class="w-full lg:w-3/5 p-6 sm:p-10 flex flex-col gap-6 items-center justify-center">
        <input
          type="text"
          class="h-14 w-full max-w-md border border-white/20 px-4 outline-none text-lg sm:text-xl bg-[#121420] text-white rounded-xl placeholder:text-gray-400 focus:border-blue-400 transition"
          placeholder="https://example.com"
        />

        <button
          type="button"
          class="h-14 w-full max-w-md border border-white/20 bg-[#121420] hover:bg-[#252a42] rounded-xl text-lg sm:text-xl tracking-wider cursor-pointer text-white transition-colors"
        >
          Generate QR Code
        </button>
      </div>

      {/* Preview Side */}
      <div class="w-full lg:w-2/5 border-t lg:border-t-0 lg:border-l border-white/20 p-6 sm:p-10 flex flex-col justify-center items-center bg-[#18202c]">
        <div class="h-56 w-56 sm:h-64 sm:w-64 bg-amber-100 mb-6 rounded-xl flex items-center justify-center text-black">
          {/* QR Canvas / Image Output */}
        </div>

        <button
          type="button"
          class="h-14 w-full max-w-xs border border-white/20 rounded-xl text-lg sm:text-xl tracking-wider cursor-pointer hover:bg-white/10 transition-colors "
        >
          Download PNG
        </button>
      </div>
    </section>
  );
}

export default QrCode;