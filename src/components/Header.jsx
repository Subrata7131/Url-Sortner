import { AiOutlineGoogle } from "solid-icons/ai";

 function Header() {

    return (
        <div>
            <header className="h-24 bg-[#1b2432] flex items-center justify-between">
                <img src="logo.svg" alt="Logo" className="h-20 pl-2" />
                <button className="h-20 w-45 border-2 border-white rounded-xl flex items-center justify-center gap-2 mr-2">
                    <AiOutlineGoogle class="text-4xl text-white ml-2" />
                    <span className="text-white text-2xl font-bold">Login</span>
                </button>

            </header>
        </div>
    );
}
    export default Header;