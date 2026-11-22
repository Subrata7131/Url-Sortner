

function ShortLink() {
  

  return (
    <section className="h-120 w-350 border mt-20 flex flex-col items-center justify-center rounded-2xl bg-[#1b2432] gap-8">
      <h2 className="text-3xl text-white">Shorten Your Link</h2>

      <input
        type="text"
        className="h-15 w-200 border placeholder:text-2xl pl-4 outline-none text-2xl bg-[#121420] text-white rounded-xl"
        placeholder="https://your-long-url.com"
      />

      <button
        className="h-15 w-200 border bg-[#121420] hover:bg-[#252a42] rounded-2xl text-2xl tracking-widest cursor-pointer text-white "
      >
        Generate Short Link
      </button>

      
    </section>
  );
}

export default ShortLink;