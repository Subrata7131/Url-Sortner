
 function QrCode() {

    return (
        <section className="h-120 w-350 border mt-20 flex  rounded-2xl">

          <div className="h-120 w-210 flex flex-col gap-10 items-center justify-center">

            <input type="text" className="h-15 w-150 border placeholder:text-2xl pl-4 outline-none text-2xl" placeholder="https:// "  value={"https:// "}/>

            <button className="h-15 w-150 border bg-[#1b2432] rounded-2xl text-2xl tracking-widest cursor-pointer">
              Generate QR Code
            </button>

          </div>

          <div className=" w-140 border-l flex flex-col justify-center items-center bg-[#1b2432] rounded-r-2xl ">

            <div className="h-72 w-80 bg-amber-100 mb-6">

            </div>

            <button className="w-80 h-16 border rounded-2xl text-2xl tracking-widest cursor-pointer">
              Download PNG
            </button>

          </div>
        </section>
    );
}
    export default QrCode;