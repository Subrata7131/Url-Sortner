import { RiSystemCheckFill, RiSystemErrorWarningFill } from "solid-icons/ri";

function Consent() {
  return (
    <section class="p-4">
      <div class="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-5 rounded-3xl border border-l-8 border-[#e27917] p-6 md:mt-14 md:flex-row md:p-8">
        <RiSystemErrorWarningFill class="size-32 shrink-0 text-amber-400 " />

        <p class="min-w-0 flex-1 text-center text-base leading-relaxed sm:text-lg md:text-left md:text-xl">
          This{" "}
          <span class="font-bold wrap-anywhere">https://urlsortner/123</span>{" "}
          redirects to{" "}
          <span class="font-bold wrap-anywhere">www.youtube.com</span> site.
        </p>

        <button
          type="button"
          class="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#403f4c] px-6 py-3 font-medium transition hover:bg-[#403f4c] hover:text-white md:w-auto"
        >
          <span>I agree</span>
          <RiSystemCheckFill class="size-5" />
        </button>
      </div>
    </section>
  );
}

export default Consent;