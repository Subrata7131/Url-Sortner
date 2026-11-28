import Header from "./components/Header";
import Mainbutton from "./components/Mainbutton";
import { A, useLocation } from "@solidjs/router"; 

function App(props) {
  const location = useLocation(); 
  
  return (
    <div className="min-h-full flex flex-col bg-[#121420]">
      <Header />
      <main className="flex items-center justify-center text-white flex-col overflow-auto">

        
        
        <span class="text-4xl mt-6 mb-10">
          {location.pathname.toLowerCase() === "/qrcode"
            ? "Generate QR Code"
            : "Generate Short Link"}
        </span>

        <Mainbutton />
        {props.children}

        <concernt/>

        
      </main>
      <footer class="mt-auto px-4 pt-8 pb-5 ">
        <nav aria-label="Legal" class="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <A href="/privacy-policy" class="py-2 text-sm text-white underline underline-offset-4">Privacy Policy</A>
          <A href="/terms-and-conditions" class="py-2 text-sm text-white underline underline-offset-4">Terms &amp; Conditions</A>
        </nav>
      </footer>
    </div>
  );
}

export default App;