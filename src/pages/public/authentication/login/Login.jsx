import Logo from "../../../../assets/components/logo/logo";

export default function Login(){
    return <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <div className="hiden bg-image p-5 md:block">
            <div className="flex flex-col h-full justify-between">
                <div className="flex items-center space-x-3">
                    <Logo/>
                    <div className="font-semibold text-2xl text-white tracking-tight">
                        Kunang kunang
                    </div>
                </div>
            </div>
            <div className="font-semibold text-center text-white">
                &copy; 2025 kunang kunang
            </div>
        </div>
    
}