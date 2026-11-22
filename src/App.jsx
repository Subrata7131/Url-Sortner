
import Header from "./components/Header";
import Mainbutton from "./components/Mainbutton";

 function App(props) {

  return (
    <div className="h-full bg-[#121420] ">
      <Header/>
      <main className="flex items-center justify-center text-white flex-col">
        <span class="text-4xl mt-6 mb-10">Generate QR Code</span>
        <Mainbutton/>

        {props.children}
      </main>

    </div>
  );
}
  export default App;