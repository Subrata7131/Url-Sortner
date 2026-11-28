import { AiOutlineGoogle } from "solid-icons/ai";

 function Header() {

    return (
        <div>
            <header class="h-24 bg-[#1b2432] flex items-center justify-between">
                <img src="logo.png" alt="Logo" class="h-20 pl-2" />
                <button class="h-20 w-45 border-2 border-white rounded-xl flex items-center justify-center gap-2 mr-2">
                    <AiOutlineGoogle class="text-4xl text-white ml-2" />
                    <span class="text-white text-2xl font-bold">Login</span>
                </button>

            </header>
        </div>
    );
}
    export default Header;