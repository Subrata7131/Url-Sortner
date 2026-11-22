import { A } from "@solidjs/router";

function Mainbutton() {
  return (
    <div className="flex">
      <button className="h-18 w-50 border">
        <A href="/shortlink" className="w-full h-full flex items-center justify-center">
          <span className="text-2xl tracking-widest cursor-pointer">SortLink</span>
        </A>
      </button>

      <button className="h-18 w-50 border">
        <A href="/qrcode" className="w-full h-full flex items-center justify-center">
          <span className="text-2xl tracking-widest cursor-pointer">QR Code</span>
        </A>
      </button>
    </div>
  );
}

export default Mainbutton;