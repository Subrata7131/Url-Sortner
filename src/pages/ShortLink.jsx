import { createEffect, createSignal } from "solid-js";

function ShortLink() 

{
  const [url,seturl] = createSignal("");

  const generateHandler =()=>{
    console.log('a');
  };

  createEffect(()=>{
    console.log(url());
    
  })

  return (
    <section class="w-full max-w-3xl border border-white/20 mt-8 sm:mt-12 flex flex-col items-center justify-center rounded-2xl bg-[#1b2432] p-6 sm:p-12 gap-6 shadow-xl">
      <h2 class="text-2xl sm:text-3xl text-white font-semibold text-center">
        Shorten Your Link
      </h2>

      <input
        type="text"
        class="h-14 w-full max-w-xl border border-white/20 px-4 outline-none text-lg sm:text-xl bg-[#121420] text-white rounded-xl placeholder:text-gray-400 focus:border-blue-400 transition"
        placeholder="https://your-long-url.com"

        value={url()} onInput={e => seturl(e.target.value)}
      />

      <button
        type="button"
        class="h-14 w-full max-w-xl border border-white/20 bg-[#121420] hover:bg-[#252a42] rounded-xl text-lg sm:text-xl tracking-wider cursor-pointer text-white transition-colors"
        onClick={generateHandler}
      >
        Generate Short Link
      </button>
    </section>
  );
}

export default ShortLink;