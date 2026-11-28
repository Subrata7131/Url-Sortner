import { A } from "@solidjs/router";

function Mainbutton() {
  return (
    <div class="flex items-center justify-center gap-2 sm:gap-4 w-full max-w-md px-2">
      <A
        href="/shortlink"
        activeClass="bg-white/20 border-white"
        class="flex-1 h-12 sm:h-14 border border-white/30 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors text-lg sm:text-xl tracking-wider"
      >
        ShortLink
      </A>

      <A
        href="/qrcode"
        activeClass="bg-white/20 border-white"
        class="flex-1 h-12 sm:h-14 border border-white/30 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors text-lg sm:text-xl tracking-wider"
      >
        QR Code
      </A>
    </div>
  );
}

export default Mainbutton;